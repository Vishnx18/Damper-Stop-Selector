import {study,simulate} from '../src/stop.js';
import s from '../examples/startup.json' with {type:'json'};
import os from 'node:os';
function time(fn){
  for(let i=0;i<3;i++)fn();
  const ms=[];
  for(let i=0;i<15;i++){const start=performance.now();fn();ms.push(performance.now()-start);}
  ms.sort((a,b)=>a-b);
  return {median_ms:ms[7],min_ms:ms[0],max_ms:ms[14]};
}
const full=time(()=>study(s));
const replay=method=>time(()=>simulate(s,135,20,false,method));
const refinement=[1000,2000,4000,8000,16000,32000].map(rate=>{
 const settings={...s,rate};
 const {force,residual}=simulate(settings,135,20);
 const mid=simulate(settings,135,20,false,'midpoint');
 const {choice,shortcut}=study(settings);
 return {rate,force,residual,midpoint_residual:mid.residual,choice,shortcut};
});
console.log(JSON.stringify({node:process.version,cpu:os.cpus()[0].model,platform:os.platform(),
  settings:s,trials:15,full,secant:replay('secant'),midpoint:replay('midpoint'),
  maxRSS_KiB_linux:process.resourceUsage().maxRSS,refinement},null,2));
