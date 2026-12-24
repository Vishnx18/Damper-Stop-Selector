import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {gradient,simulate,select,study} from '../src/stop.js';
import s from '../examples/startup.json' with {type:'json'};
const r=study(s), hit=r.rows[1];
test('discrete work on both sides, crossings and coincident endpoints',()=>{
 const V=a=>Math.max(0,Math.abs(a)-1)**2/2;
 for(let a=-3;a<=3;a+=.25)for(let b=-3;b<=3;b+=.25){
  assert.ok(Math.abs(gradient(a,b,1)*(b-a)-V(b)+V(a))<1e-14);
  if(a===b)assert.equal(gradient(a,b,1),Math.sign(a)*Math.max(0,Math.abs(a)-1)||0);
 }
});
test('analytic no-contact first step in absolute coordinates',()=>{
 const h=1/s.rate,t=h/2,w=20*Math.PI;
 const link=1.4*.94*w+h*5*(.94*w)**2/2;
 const f=100*Math.cos(2*Math.PI*(6*t+4*t*t/.35));
 const xdot=f/(200/h+3*w+h*100*w*w/2+link-link**2/(10/h+link));
 const ydot=xdot*link/(10/h+link);
 assert.ok(Math.abs(simulate(s,0,80,true).samples[1][1]-1000*h*(ydot-xdot))<1e-15);
});
test('opposite phase reverses all relative displacements',()=>{
 const a=simulate(s,45,80,true),b=simulate(s,225,80,true);
 a.samples.forEach((v,i)=>assert.ok(Math.abs(v[1]+b.samples[i][1])<1e-10));
});
test('zero force at large gap, consistent tie breaking',()=>{
 const a=study({...s,gap:10});
 assert.equal(a.choice,10);assert.ok(a.rows.every(b=>b.hits===0&&b.force===0&&b.travel===a.free.travel));
});
test('insufficient depth',()=>assert.equal(study({...s,depth:.1}).choice,null));
test('exact equality and unsorted objective',()=>{
 assert.equal(select([{compression:1,force:5,stiffness:5},{compression:.2,force:2,stiffness:10}],.2),10);
});
test('false pass and changed choice',()=>{
 assert.deepEqual([r.free.phase,hit.phase,r.shortcut,r.choice],[15,135,20,40]);
 assert.ok(hit.single.compression<s.depth&&!hit.pass&&hit.hits===10);
 assert.ok(Math.abs(hit.force-36.76997)<.001);
});
test('energy ledger and midpoint regression',()=>{
 for(const a of r.rows){
  assert.ok(a.residual<1e-10&&a.stored>0&&a.returned>0);
  assert.ok(Math.abs(a.stored-a.returned)<1e-10);
 }
 assert.ok(simulate(s,135,20,false,'midpoint').residual>1e-7);
});
test('refinement keeps the decision',()=>{
 for(const rate of [2000,16000])assert.equal(study({...s,rate}).choice,r.choice);
});
for(const [key,value] of [['gap',Infinity],['gap',0],['depth',-1],['depth',NaN],['ms',200.5],['rate',1300],['rate',0]])
 test('reject '+key+' '+value,()=>assert.throws(()=>study({...s,[key]:value}),RangeError));
test('reject invalid trials',()=>{
 for(const args of [[NaN,20],[0,170],[0,-1],[0,10,false,'bad']])assert.throws(()=>simulate(s,...args),RangeError);
});
test('CLI and invalid file',()=>{
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['src/cli.js'])),r);
 assert.equal(spawnSync(process.execPath,['src/cli.js','package.json']).status,1);
});
test('bundle controls and export',async()=>{
 const html=readFileSync('dist/index.html','utf8');
 const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
 for(const [k,value] of Object.entries({gap:1.5,depth:1.8,ms:350,liner:20}))fields[k].value=value;
 let blob;
 runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
 document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},Blob,
 URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
 });
 assert.match(fields.message.textContent,/40 kN.*20 kN/);
 fields.liner.value=40;fields.liner.oninput();fields.save.onclick();
 const data=JSON.parse(await blob.text());
 assert.equal(data.worst.samples.length,6001);assert.equal(data.worst.phase,105);
 fields.depth.value=.1;fields.depth.oninput();assert.match(fields.message.textContent,/no feasible/);
 fields.gap.value=0;fields.gap.oninput();assert.ok(fields.save.disabled);
});
