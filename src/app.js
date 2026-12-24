import {study,simulate} from './stop.js';
const el=id=>document.getElementById(id);
const fixed=v=>v.toFixed(3);
function graph(worst,base,ms) {
  const data=worst.samples,n=data.length-1,end=ms+400;
  const scale=Math.max(1,Math.ceil(worst.force));
  function series(samples,color){
    const points=[];
    for(let i=0;i<=n;i+=4)points.push((52+520*i/n).toFixed(2)+','+(119-94*samples[i][2]/scale).toFixed(2));
    return '<polyline stroke="'+color+'" stroke-width="2" fill="none" points="'+points.join(' ')+'"/>';
  }
  const cut=52+520*ms/end;
  return '<svg viewBox="0 0 600 254" role="img" aria-label="Two simulated contact histories in newtons over milliseconds">'+
    '<path stroke="#486474" d="M52 25H572 M52 119H572 M52 213H572"/><path stroke="#bed7dc" stroke-dasharray="5 4" d="M'+cut+' 25V213"/>'+
    '<g fill="#bed7dc" font-size="14"><text x="8" y="30">'+scale+'</text><text x="8" y="124">0</text><text x="3" y="218">−'+scale+'</text><text x="52" y="242">0</text><text x="'+(cut-12)+'" y="242">'+ms+'</text><text x="528" y="242">'+end+' ms</text></g>'+
    series(data,'#62efcc')+series(base.samples,'#ffab68')+'</svg>';
}
let report,summary;
function draw(){
  const s={...defaults};
  for(const id of ['gap','depth','ms']){
    s[id]=Number(el(id).value);
    el(id+'Out').textContent=s[id]+(id==='ms'?' ms':' mm');
  }
  const kN=Number(el('liner').value);
  if(!summary||JSON.stringify(s)!==JSON.stringify(summary.settings))summary=study(s);
  const {free,rows,choice,shortcut}=summary;
  const row=rows.find(a=>a.stiffness===kN);
  const worst=simulate(s,row.phase,kN,true),base=simulate(s,free.phase,kN,true);
  report={...summary,columns:['s','relative_mm','signed_N','mechanical_J'],worst,base};
  const label=n=>n?n+' kN/m':'no feasible liner';
  el('message').textContent='12 phases → '+label(choice)+'　 /　 Shortcut → '+label(shortcut)+(choice!==shortcut?'　 ·　 Decisions differ':'');
  el('message').className=choice===null||choice!==shortcut?'warn':'';
  el('trial').textContent=kN+' kN/m　 /　 '+row.phase+'° vs '+free.phase+'°';
  el('plot').innerHTML=graph(worst,base,s.ms);
  el('heading').textContent=row.compression===0?'No engagement':fixed(Math.abs(s.depth-row.compression))+' mm '+(row.pass?'remaining':'over limit');
  const max=Math.max(row.compression,s.depth)*1.05;
  el('chart').innerHTML=[['Worst',row],['Shortcut',base]].map(([label,r])=>label+' · '+r.phase+'°<strong>'+fixed(r.compression)+'</strong><i style="--limit:'+100*s.depth/max+'%"><div style="width:'+100*r.compression/max+'%"></div></i>').join('');
  el('compare').innerHTML=[['Contact episodes',row.hits],['Peak force',fixed(row.force)+' N'],['Stop energy in / out',fixed(row.stored)+' / '+fixed(row.returned)+' J'],['Max balance error',row.residual.toExponential(1)+' J']].map(([a,b])=>'<div>'+a+'<strong>'+b+'</strong></div>').join('');
  el('rows').innerHTML=rows.map(r=>'<tr class="'+(r===row?'focus ':'')+(r.pass?'':'fail')+'">'+[r.stiffness,fixed(r.single.compression),fixed(r.compression),r.phase+'°',fixed(r.force),r.pass?'Pass':'Exceeds'].map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('');
}
function refresh(){
  try{draw();el('save').disabled=false;}
  catch(e){report=null;el('save').disabled=true;el('message').textContent=e.message;}
}
for(const id of ['gap','depth','ms','liner'])el(id).oninput=refresh;
el('save').onclick=()=>{
  if(!report)return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(report)],{type:'application/json'}));
  a.download='stop-study.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
refresh();
