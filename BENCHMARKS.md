# Benchmark · synthetic 350 ms chirp

Run `node benchmarks/run.js` on a quiet host. [Recorded output](benchmarks/results.json) comes from Linux, Xeon Platinum 8573C, Node 24.24.0. One process, three warmups then 15 wall-clock trials per workload using performance.now. No rendering, startup or file I/O in the timers.

|Workload|Min ms|Median ms|Max ms|
|---|---:|---:|---:|
|12 phases × 6 systems × 6000 steps|117.45|123.76|135.57|
|20 kN/m, 135°, secant|1.25|1.50|3.50|
|Same replay, midpoint|1.31|1.52|3.45|

Peak process RSS was 48,308 KiB including Node and refinement. These are single-host measurements. Timing ranges overlap for individual trials. The reason to use the secant is energy balance. See [validation](VALIDATION.md) for comparison against the cheaper phase shortcut.
