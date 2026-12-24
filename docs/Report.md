# When the free-stroke phase misses the governing stop load

**Day 007 · Technical report · 25 December 2026**
AI-assisted computational experiment prepared for Vishnu Karthick Pandian C. Unpublished.

## Abstract

A synthetic vibration absorber crosses its clearance repeatedly during a finite sweep. Replaying only the largest free-stroke phase underestimates one liner's peak compression by about 0.091 mm. This reverses its acceptability at 1.8 mm. The calculation illustrates why a linear pre-screen should be retested after contact changes the dynamics.

## Problem and motivation

Select a replaceable liner from five stiffnesses. A soft liner can require too much travel. A stiff one can transmit excessive force. The objective is to minimize maximum transmitted stop force subject to allowable compression over specified starts. A response that looked critical before contact can be detuned by the liner itself.

## Prior approaches and method

[Existing work](../NOVELTY.md) includes frequency-response optimization and general contact elements. Here the same coupled system runs from rest through coast for every candidate. For relative displacement $r$, stop potential is $S(|r|-g)_+^2/2$. The [derivation](../THEORY.md) reduces each implicit step to one bracketed scalar equation. The secant force closes the work balance even across entry and exit. The [implementation](../ARCHITECTURE.md) separates simulation, decision and paired replay.

## Experiment

Use a 100 kg primary, 5 kg absorber, 1.5 mm clearance on either side and a 100 N, 6–14 Hz drive over 350 ms followed by 400 ms of decay. Sample 12 angles in 15° steps. Evaluate 10, 20, 40, 80 and 160 kN/m plus unrestricted motion at 8 kHz. The gap and duration were selected after exploratory sweeps to expose a phase discrepancy. This is a constructed counterexample. The independent check solves the same physical assumptions in another coordinate system.

## Results and interpretation

Free travel peaks at 3.815252 mm for 15°. Under 20 kN/m the 15° case reaches 1.747236 mm compression. At 135° the peak is 1.838475 mm across ten sampled contact episodes. The 40 kN/m option peaks at 105°, reaches 1.302425 mm and transmits 52.097 N, below the other two feasible peak forces of 63.833 and 80.783 N. Its computed depth margin is 0.497575 mm. Increasing usable depth to 1.85 mm admits the 20 kN/m option with no change in trajectories.

[Independent peak errors](../VALIDATION.md) are below 0.0031 N for these five worst cases. For the 20 kN/m critical trajectory, ordinary midpoint has a maximum work imbalance of 6.53e−7 J compared with 8.42e−14 J for the secant. The [measured median](../BENCHMARKS.md) for all 72 trajectories is 123.76 ms. The alternative shortcut needs just 17 trajectories if used alone. Its computational saving comes with a false pass here.

## Limits and next experiment

No plasticity, contact damping, thermal effects, backing impact or material measurements. Sampling does not certify an angle continuum. Introduce measured force–compression loops, check nonnegative dissipation on unloading and refine phases around competing maxima. Compare held-out impact histories before any physical recommendation.

## References

1. [A novel optimal design method for tuned mass dampers with elastic motion-limiting stoppers](https://doi.org/10.1002/eqe.4232).
2. [A frictionless viscoelastodynamic contact problem with energy consistent properties](https://www.sciencedirect.com/science/article/abs/pii/S0045782508003435).
3. [SciPy initial value solver and event documentation](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html).
