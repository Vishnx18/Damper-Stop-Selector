# Standalone architecture

~~~mermaid
flowchart TD
    A[JSON input] --> C[CLI]
    B[Sliders] --> D[Browser]
    C --> E[Study]
    D --> E
    E --> F[Free phase search]
    F --> G[Contact trials]
    G --> H[Depth and force comparison]
    H --> I[JSON summary]
    H --> J[Replay two histories]
    J --> K[SVG and export]
    I --> L[Python comparison]
    M[Absolute coordinate DOP853] --> L
~~~

The shared ES module has no I/O. The build inlines the example and two modules into a single offline page. No client database access or credentials. The portfolio stores only release-level evidence and a synthetic example in its existing schema.

## Contract

* study(settings) requires numeric gap (0.1–10 mm), depth (positive through 10 mm), integer ms (100–1000), rate (1000–64000 Hz in multiples of 1000). Returns free, rows, choice and shortcut. A null choice means that none passed.
* simulate(settings, phase, stiffness, trace=false, method='secant') accepts degrees from −360 to 360 and 0–160 kN/m. The comparison method is 'midpoint'. The optional samples are time in seconds, travel in mm, signed transmitted force in N and mechanical energy in J. Summary at is time of maximum absolute travel. Hits count transitions into sampled compression. Free compression is virtual overlap.
* Input violations throw RangeError. CLI reads one file and emits JSON or an error to stderr with nonzero status. Browser disables export on error. The dropdown changes the inspected liner independently of the choice. Browser export appends paired traces. Each line uses every fourth point on screen.

For P phases, B liners, N steps and at most J bisections per contact step, work is O(P(B+1)NJ) plus O(B log B) selection. Peak working storage excluding traces is O(P+B). Each replay adds O(N). Use smaller time steps before interpreting a grazing case.
