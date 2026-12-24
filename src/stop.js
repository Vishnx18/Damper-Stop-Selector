// SI state [primary position, relative travel, primary velocity, relative velocity].
const w=20*Math.PI, K=100*w*w, C=3*w, k=5*(.94*w)**2, c=1.4*.94*w;
export const catalog=[10,20,40,80,160];
const excess=(r,g)=>Math.sign(r)*Math.max(0,Math.abs(r)-g);
export function gradient(a,b,g) {
  if (a>=g && b>=g) return (a+b)/2-g;
  if (a<=-g && b<=-g) return (a+b)/2+g;
  if (a===b) return 0;
  const u=excess(a,g),v=excess(b,g);
  return (v-u)*(v+u)/(2*(b-a));
}
function validate({gap,depth,ms,rate}) {
  if (![gap,depth,ms,rate].every(Number.isFinite)||gap<.1||gap>10||depth<=0||depth>10||
      !Number.isInteger(ms)||ms<100||ms>1000||!Number.isInteger(rate)||rate%1000||rate<1000||rate>64000)
    throw new RangeError('Expected gap 0.1–10 mm, depth (0,10] mm, integer 100–1000 ms, rate 1000–64000 Hz in 1000 Hz increments');
}
/** Run a single phase, optionally collecting every endpoint. Stiffness in kN/m. */
export function simulate(s,phase,stiffness,trace=false,method='secant') {
  validate(s);
  if (!Number.isFinite(phase)||!Number.isFinite(stiffness)||Math.abs(phase)>360||
    stiffness<0||stiffness>160||!['secant','midpoint'].includes(method)) throw new RangeError('Invalid trial');
  const h=1/s.rate,T=s.ms/1000,g=s.gap/1000,S=1000*stiffness;
  const A=210/h+C+h*K/2,B=10/h,H=B+c+h*k/2-B*B/A;
  const cut=s.ms*(s.rate/1000), count=cut+0.4*s.rate;
  let x=0,r=0,v=0,z=0,work=0,loss=0,energy=0,residual=0,peak=0,at=0,hits=0,stored=0,returned=0;
  const samples=trace?[[0,0,0,0]]:undefined;
  for(let i=1;i<=count;i++){
    const t=(i-.5)*h;
    const f=i<=cut?100*Math.cos(2*Math.PI*(6*t+4*t*t/T)-phase*Math.PI/180):0;
    const p=(210*v/h+B*z+f-K*x)/A;
    const free=(B*(v+z)-k*r-B*p)/H;
    let u=free;
    if(S && (Math.abs(r)>g || Math.abs(r+h*free)>g)){
      // Monotone scalar equation bracketed by the free step and reflection.
      let lo=Math.min(free,-2*r/h),hi=Math.max(free,-2*r/h);
      for(let j=0;j<55;j++){
        u=(lo+hi)/2;
        if(u===lo||u===hi) break;
        const G=method==='secant'?gradient(r,r+h*u,g):excess(r+h*u/2,g);
        const balance=H*(u-free)+S*G;
        if(balance===0)break;
        if(balance<0)lo=u;else hi=u;
      }
    }
    const a=p-B*u/A,prev=excess(r,g);
    x+=h*a;r+=h*u;v=2*a-v;z=2*u-z;
    const e=excess(r,g),delta=S*(e*e-prev*prev)/2;
    if(delta>0)stored+=delta;else returned-=delta;
    if(S && e && e*prev<=0)hits++;
    if(Math.abs(r)>peak){peak=Math.abs(r);at=i*h;}
    work+=h*a*f;loss+=h*(C*a*a+c*u*u);
    energy=(100*v*v+5*(v+z)**2+K*x*x+k*r*r+S*e*e)/2;
    residual=Math.max(residual,Math.abs(energy+loss-work));
    if(trace)samples.push([i*h,1000*r,S*e,energy]);
  }
  const travel=1000*peak,compression=Math.max(0,travel-s.gap);
  return {phase,stiffness,travel,compression,force:stiffness*compression,at,hits,work,loss,energy,residual,stored,returned,...(trace?{samples}:{})};
}
export function select(rows,depth) {
  return rows.filter(row=>row.compression<=depth).sort((a,b)=>a.force-b.force||a.stiffness-b.stiffness)[0]?.stiffness??null;
}
export function study(s) {
  validate(s);
  const phases=Array.from({length:12},(_,i)=>15*i);
  const worst=list=>list.reduce((a,b)=>b.travel>a.travel?b:a);
  const free=worst(phases.map(phi=>simulate(s,phi,0)));
  const rows=catalog.map(stiffness=>{
    const trials=phases.map(phi=>simulate(s,phi,stiffness));
    const single=trials.find(row=>row.phase===free.phase);
    return {...worst(trials),single,pass:worst(trials).compression<=s.depth};
  });
  const choice=select(rows,s.depth),shortcut=select(rows.map(row=>row.single),s.depth);
  return {settings:s,phases,free,rows,choice,shortcut};
}
