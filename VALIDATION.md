# Verification record

The clean Node build reproduced the single-file demo and CLI JSON byte for byte. All 19 tests passed, including an analytical first midpoint step with no contact derived in absolute coordinates, phase reversal, free travel, both signs of engagement, discrete work, failure paths, CLI and bundled UI. The independent Python output repeated byte for byte locally. No hardware measurements were used.

## Independent integration

Run `python tests/reference.py`. With NumPy 2.3.5 and SciPy 1.17.0, [DOP853](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html) integrated the two absolute positions and velocities in 72 trials. Split at shutoff, limit steps to 2 ms, use relative tolerance 2e−11 and absolute tolerance 2e−13. Compare interval boundaries and zeros of relative velocity. Event detection can miss multiple roots per step. The reference independently selects both catalogue decisions. Assertions require matching phases, worst travel within 0.0002 mm and peak force within 0.01 N.

|kN/m|Worst angle|8 kHz mm|Reference mm|Absolute error N|
|---:|---:|---:|---:|---:|
|10|150°|2.136596|2.136604|0.000074|
|20|135°|1.838475|1.838498|0.000450|
|40|105°|1.302425|1.302408|0.000676|
|80|105°|0.797911|0.797886|0.001960|
|160|135°|0.504893|0.504874|0.003022|

The largest absolute worst-travel difference is 0.00002451 mm rounded up. The shortcut checks 15° at every stiffness. Both implementations reject its choice at 135°. See [raw reference](benchmarks/reference.json).

## Time refinement at 20 kN/m and 135°

|Hz|Peak N|Max secant residual J|Max midpoint residual J|
|---:|---:|---:|---:|
|1000|36.756567|1.24e−14|5.07e−5|
|2000|36.772008|4.93e−14|1.83e−5|
|4000|36.769921|1.88e−14|4.35e−6|
|8000|36.769507|8.42e−14|6.53e−7|
|16000|36.770006|3.05e−14|1.96e−7|
|32000|36.769969|6.98e−13|7.73e−8|

The independent target is 36.769957 N. Peak errors shrink overall but are nonmonotone. All six resolutions give 40 vs 20 kN/m. Residuals accumulate rounding noise. Do not generalize these errors to new settings, grazing boundaries or continuous phases.
