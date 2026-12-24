# A 30-minute mechanics lab

## Start with work

Review vectors, quadratic forms, slopes, numerical integration and the intermediate value theorem. A spring's force is the slope of its energy curve. Inside the gap the slope vanishes. Compress a 20 kN/m liner by 1 mm and it stores half of 20 N times 0.001 m, or 0.01 J. Releasing it returns that energy in the model. The separate dashpots dissipate energy.

A vibration absorber moves relative to the primary. Write its absolute velocity as $v_x+v_r$. Expanding $5(v_x+v_r)^2/2$ creates the off-diagonal mass terms. Start with [the equations](THEORY.md) and derive the work balance by multiplying each equation by the corresponding displacement increment. The secant converts nonlinear force times travel exactly into potential change.

## Trace a run

1. Read examples/startup.json. Convert 1.5 mm to 0.0015 m. The default trial has 2800 driven steps and 3200 coast steps.
2. In src/stop.js, study first runs 12 free trajectories. It retains the angle with greatest absolute relative travel. Each catalogue entry then repeats all starts with contact.
3. In simulate follow p, free and H. The first row expresses primary speed in terms of relative speed. The second leaves one increasing function. Bracket the root with the free and reflected endpoints.
4. Read gradient. Try moving from zero to twice the gap. A midpoint sample sees zero force, although the endpoint stores energy. A secant accounts for that work.
5. Follow the ledger through the coast interval. Check the peak and gross returned energy separately. select discards excessive compressions and compares peak forces.
6. Run the CLI and open the page. The table uses all endpoints. The plotted histories use every fourth point. Compare the exported endpoints with tests/reference.py, which locates turning points instead.

## Practice

* Minutes 0–5. Sketch the two masses and directions of contact force.
* 5–12. Derive the energy in the example above and check units.
* 12–20. Inspect the 20 kN/m liner at 1.8 mm depth. Predict what changes at 1.85 mm. Test it.
* 20–26. Derive the two thresholds for the shortcut and full screen from exported travel.
* 26–30. Explain why stable energy can coexist with an inaccurate peak.

Avoid treating gap as total stroke, applying the force to both masses with the same sign, or confusing contact count with dissipated energy. Potential applications include machine run-up studies and absorber packaging experiments after calibration. Read the [report references](docs/Report.md) and [source comparison](NOVELTY.md).

## Personal extensions to implement

1. Add a 7.5° grid and test that the old angles remain included.
2. Locate peak travel by quadratic interpolation with an endpoint guard.
3. Add a separate CSV export for each contact interval including time and impulse.

## Quiz and debugging

Why do 180° shifts suffice? Which matrix term changes when absorber mass changes? Why is 1.8 mm absent from the equations? Why does the orange comparison phase move if the sweep duration changes? Check your reasoning against odd symmetry, kinetic energy, a postprocessed constraint and transient interference, respectively.

In a disposable copy replace the secant with a midpoint sample. Run the energy regression. Locate the first step with nonzero spurious work, verify that the gap boundary is inside the step, restore the secant and rerun. Record what you observed before claiming personal completion.
