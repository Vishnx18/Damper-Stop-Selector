# Mechanics and integration

Let $x$ denote primary displacement and $r=y-x$ absorber travel relative to the primary, positive to the right. Ground is fixed. Both point masses start at rest with springs unstrained. Only translation is allowed. With $\omega=20\pi$ rad/s, the 100 kg primary has $K=100\omega^2$, $C=3\omega$. The 5 kg absorber has $k=5(0.94\omega)^2$, $c=1.4(0.94\omega)$. Stiffness is in N/m and viscous damping in N s/m. These are hypothetical values.

For symmetric clearance $g$ define $e(r)=\operatorname{sgn}(r)(|r|-g)_+$ and $V=S e^2/2$. Thus $V'=S e$ is the signed reaction transmitted to the primary. Storage is reversible. A usable depth $d$ defines a screening constraint only. Predictions past that depth represent continuation of the spring law.

Kinetic energy $[100\dot x^2+5(\dot x+\dot r)^2]/2$ gives the mass matrix by taking its velocity Hessian. Linear springs store $(Kx^2+kr^2)/2$. Applying Lagrange's equations with Rayleigh function $(C\dot x^2+c\dot r^2)/2$ gives

$$
M\ddot q+D\dot q+Lq+(0,V')^T=(F,0)^T,\quad
q=(x,r)^T,\quad M=\begin{bmatrix}105&5\\5&5\end{bmatrix},\quad
D=\mathrm{diag}(C,c),\quad L=\mathrm{diag}(K,k).
$$

Integrate instantaneous frequency $6+8t/T$ Hz to obtain $F=100\cos(2\pi(6t+4t^2/T)-\phi)$ N through $T$, then zero for 0.4 s. Use seconds, metres and radians internally. All equation terms have units of force. At twice the phase range, shifting by $\pi$ negates forcing and the entire odd solution. Hence absolute maxima repeat every 180°.

## One step

Set $u=(v_{n+1}+v_n)/2$, $q_{n+1}=q_n+hu$. Replace the nonlinear reaction with $G=[V(r_{n+1})-V(r_n)]/(r_{n+1}-r_n)$ using the derivative at coincidence. Within one elastic branch the exact secant is its midpoint force. Across a boundary use the factored difference of squares. Substitution gives

$$
Au=b-(0,G)^T,\quad A=2M/h+D+hL/2,\quad b=2Mv_n/h-Lq_n+(F_{mid},0)^T.
$$

Eliminate $u_1=(b_1-A_{12}u_2)/A_{11}$. Let $H=A_{22}-A_{12}^2/A_{11}>0$ by positive definiteness, $u_f=(b_2-A_{12}b_1/A_{11})/H$. Solve $H(u_2-u_f)+G=0$. Convexity makes the secant nondecreasing in its second argument, so this root is unique. At $u_2=-2r_n/h$ the endpoint is reflected, giving zero secant by evenness. The residual there and at $u_f$ have opposite weak signs. Bisect up to 55 times or until floating endpoints coincide or the residual vanishes. Skip this solve entirely for a free segment inside the gap. Recover $v_{n+1}=2u-v_n$.

## Work and stability

Dot the momentum equation with $hu$. Each symmetric quadratic form telescopes via $(a+b)^TA(a-b)=a^TAa-b^TAb$. The secant contributes precisely $\Delta V$. For total mechanical energy $E$,

$$E_{n+1}-E_n+h u^TDu=h F_{mid}u_1.$$

This limits energy in unforced motion independently of step size in exact arithmetic. The code accumulates damping and input work separately, tracking the largest absolute imbalance in J. It sums positive and negative endpoint potential changes as gross storage and return. Substep excursions can be missed. The conventional midpoint comparator fails the secant identity on crossings. Small residual does not imply accurate timing. On a smooth branch midpoint has local error $O(h^3)$ and global order two. Switches and sampling of peaks complicate measured order. Check refinement and independent extrema.

## Decision

For each stiffness take $p_S=\max_{\phi,n}(|r_{S,\phi,n}|-g)_+$ using 15° spacing. Keep $p_S\le d$, minimize $S p_S$, then prefer lower stiffness on equality. The shortcut restricts phases to the argmax of unrestricted travel. Stiffness in kN/m times compression in mm gives N. Depth has no feedback in these equations, so for fixed trajectories the feasible set changes only at the listed compressions. The 20 kN/m false-pass interval runs from 1.747236 to just below 1.838475 mm at the default resolution (rounded). A denser grid can raise the observed maximum. Neither continuous-phase bounds nor true material limits are implied.
