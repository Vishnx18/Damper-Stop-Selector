"""Independent physical coordinates x,y. Locate extrema via relative-velocity roots."""
import json
import subprocess
import numpy as np
import scipy
from scipy.integrate import solve_ivp

def reference(phi, stiffness, s):
    gap = s['gap'] / 1000
    T = s['ms'] / 1000
    def turn(t, state):
        return state[3] - state[2]
    def rhs(t, state):
        x,y,v,u = state
        r = y-x
        stop = 1000*stiffness*(max(r-gap,0)+min(r+gap,0))
        link = 5*(18.8*np.pi)**2*r + 2*.14*5*18.8*np.pi*(u-v) + stop
        drive = 100*np.cos(2*np.pi*(6*t+4*t*t/T)-np.deg2rad(phi)) if on else 0
        return v,u,(drive-100*(20*np.pi)**2*x-60*np.pi*v+link)/100,-link/5
    last = np.zeros(4)
    peak = 0
    for start,end,on in [(0,T,True),(T,T+.4,False)]:
        sol=solve_ivp(rhs,[start,end],last,method='DOP853',events=turn,
                      max_step=.002,rtol=2e-11,atol=2e-13)
        assert sol.success
        last=sol.y[:,-1]
        peak=max(peak,abs(last[1]-last[0]),*(abs(y-x) for x,y,_,_ in sol.y_events[0]))
    return peak*1000

case=json.loads(subprocess.check_output(['node','src/cli.js']))
s=case['settings']
rows=[]
for row in [case['free'],*case['rows']]:
    k=row['stiffness']
    results={p:reference(p,k,s) for p in range(0,180,15)}
    phi=max(results,key=results.get)
    assert phi==row['phase']
    error=abs(results[phi]-row['travel'])
    assert error<.0002 and k*error<.01
    single=results[case['free']['phase']]
    if k:
        assert abs(single-row['single']['travel'])<.0002
    rows.append(dict(k=k,phase=phi,compression_mm=results[phi]-s['gap'],
                     shortcut_mm=single-s['gap'],error_mm=error,error_N=k*error))
def pick(key):
    return min((r['k']*r[key],r['k']) for r in rows[1:] if r[key]<=s['depth'])[1]
assert pick('compression_mm')==case['choice']==40
assert pick('shortcut_mm')==case['shortcut']==20
print(json.dumps(dict(numpy=np.__version__,scipy=scipy.__version__,solves=72,rows=rows),indent=2))
