# Interview practice · Day 007

AI-assisted work. Treat these as explanations of the artifact. Only claim tasks you have personally reproduced.

## 30 seconds

A vibration absorber can hit its travel stops during startup. Choosing a bumper by replaying just the worst unrestricted phase can miss overload. The solver tests each liner under 12 starting phases and compares force after rejecting excessive compression. In a synthetic case the shortcut chose 20 kN/m and the broader screen chose 40. An independent SciPy calculation reproduced both choices.

## Two minutes

Sketch the primary connected to ground and the small mass attached to it through a spring and a dashpot. Both begin at rest. A frequency sweep crosses the operating band, then switches off. Keeping the decay interval matters because stored energy keeps moving between the masses. Two symmetric elastic stops transmit force only outside a clearance. Engagement changes effective stiffness and can change which starting phase produces maximum travel.

For each liner the code records the greatest compression across all trials. A depth violation disqualifies it. Of the survivors the lowest maximum force wins. The comparison keeps the angle that maximized travel without stops and replays only that angle for every candidate. In the example that angle is 15°. The 20 kN/m liner appears acceptable there, but reaches 1.838 mm at 135°, exceeding a 1.8 mm allowance.

The solver uses an implicit step with a force computed from the change in spring energy. A conventional force sample can miss work when a step straddles first touch. Separate absolute-coordinate integration with turning-point detection checks the predicted peaks. Neither model represents measured rubber behaviour. The result identifies a weakness in a screening shortcut for this numerical example.

## Five-minute whiteboard walkthrough

1. **First minute, draw and define.** Label x and y from ground and write r=y−x. Use the 100 kg primary and 5 kg absorber to expand kinetic energy. Derive the cross term and point to 5 kg on both off-diagonals. Explain why the absorber spring depends only on r. Mark positive and negative gaps and sketch the flat middle of the potential.
2. **Second minute, derive the step.** Integrate the chirp frequency to get the phase. Use average velocity for displacement and recover final velocity by reflection about the average. Write $A=2M/h+D+hL/2$. Eliminate the first unknown to leave a positive Schur complement. Explain why reflecting the initial travel gives an endpoint with equal potential, bracketing the nonlinear root against the free step. Walk through one bisection.
3. **Third minute, demonstrate the failure.** Advance from zero to twice the gap. The force evaluated at the midpoint vanishes at touch. The exact potential change is positive. Divide that change by the travel increment and show why its product with displacement restores work. Add kinetic energy, both linear spring energies and stop storage. Distinguish gross exchanged energy from viscous loss.
4. **Fourth minute, interpret the data.** Draw the 1.8 mm limit and mark 1.747 and 1.838 mm on opposite sides. Use the table to compare 40, 80 and 160 kN/m. Stiffer choices reduce compression here while increasing peak force. Explain why eligibility must be checked before sorting. Use the depth control to admit 20 kN/m without changing the trajectories.
5. **Final minute, defend the evidence.** The independent solver uses x,y and relative-velocity events. Discuss the worst 0.00303 N absolute discrepancy or less. Show why energy balance alone cannot locate a turning point. Contrast 72 vs 17 solves and O(PBNJ) work with O(P+B) summary storage plus O(N) per trace. Propose finer phase spacing, a measured hysteresis loop and a backing-plate model before considering real hardware.

## Fifteen technical questions

1. **Why relative travel?** It makes the gap constraint and both coupling elements scalar.
2. **Why a full mass matrix?** The secondary velocity contains both generalized speeds.
3. **Why a quadratic penalty?** It gives a continuous, piecewise-linear restoring force.
4. **What happens at exact touch?** Compression and force are zero.
5. **Why a secant?** Its work equals the finite potential difference across an entire step.
6. **What happens at zero displacement increment?** Use the derivative to avoid dividing by zero.
7. **Why is bisection valid?** A positive linear slope plus a monotone secant gives one bracketed root.
8. **Why can a phase ranking change?** Contact changes the trajectory and the timing of energy exchange.
9. **Why only half a turn?** Opposite forcing negates the response of this symmetric rest-start model.
10. **Why keep a coast interval?** Relative motion can continue after shutoff.
11. **What is the no-solution signal?** A null choice means every liner exceeded depth.
12. **Why separate browser and kernel?** The CLI and UI share one decision implementation with different I/O.
13. **What limits throughput?** Phase and liner counts multiply the number of implicit time steps.
14. **Why use DOP853?** An adaptive high-order method in independent coordinates checks the fixed-step path.
15. **What is unresolved?** Between-angle peaks, backing impacts and real material losses.

## Ten deeper follow-ups

1. Prove monotonicity of the divided difference for a convex differentiable potential.
2. Derive a Lipschitz bound on phase error over the finite horizon.
3. How would a preload invalidate the half-turn reduction?
4. Can the peak convergence rate fall near grazing?
5. What replaces the reflection bracket for asymmetric stops?
6. How would a dissipative unloading branch modify the ledger?
7. How would you detect multiple extrema inside one reference step?
8. How would you derive a rigid-stop limit under time refinement?
9. Can a reduced basis preserve unilateral constraints?
10. How would uncertainty in depth change the decision objective?

## Five coding exercises

1. Test a zero-stroke constant state directly in the gradient helper.
2. Parallelize phases and preserve deterministic tie order.
3. Add a finer grid and compare both decisions.
4. Implement step doubling and flag unresolved peaks.
5. Construct a force versus compression loop from exports.

## Five viva prompts

1. Draw all force directions for negative travel.
2. Give the SI units of H.
3. Explain the difference between impulse and work.
4. Explain why a liner can return energy.
5. Identify the first assumption to test on a real rig.

## Three evidence-based résumé options

Use only with the AI attribution and add personal contributions separately after confirmation.

* AI-assisted computational mechanics study comparing five elastic liners over 12 starting phases, exposing a 0.091 mm compression underestimate in a synthetic example.
* AI-assisted solver verification with 72 SciPy reference trajectories and maximum catalogue peak-force difference below 0.0031 N.
* AI-assisted interactive lab with 19 automated tests and 123.76 ms median analysis time on a Xeon Platinum 8573C.
