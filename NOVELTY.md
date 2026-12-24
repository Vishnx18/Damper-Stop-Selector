# Design comparison · 25 December 2026

Searches run before implementation, with public web indexing for GitHub, product manuals and paper abstracts.

- tuned mass damper motion limiting stops bumper stiffness optimization peak contact force stroke vibration absorber
- site:github.com impact damper tuned mass damper nonlinear end stop simulation
- discrete gradient energy conserving unilateral contact penalty time stepping mechanical systems paper
- Simscape translational hard stop stiffness force product simulation gap
- tuned mass damper bumper bottom out discrete gradient chirp phase stiffness selection impact end stops

## Closest inspected descriptions

* [Elastic motion-limiting stoppers, Earthquake Engineering & Structural Dynamics](https://doi.org/10.1002/eqe.4232) addresses piecewise stiffness and design via averaged frequency response. Here the catalogue is tested in a coupled, finite chirp and coast, preserving initial phase.
* [TunedMassDamper on GitHub](https://github.com/joshniemela/TunedMassDamper/blob/main/README.md) includes coupled simulations and energy plots. Its README does not describe a phase-dependent compression rejection rule.
* [Simscape Foundation Library, Translational Hard Stop](https://it.mathworks.com/help/pdf_doc/simscape/simscape_ref.pdf#page=993) models contact. A component can be used to build many studies. The comparison here concerns a ready-to-run decision and its counterexample.
* [Energy-consistent contact analysis](https://www.sciencedirect.com/science/article/abs/pii/S0045782508003435) considers a viscoelastic body and obstacle with a velocity law. Energy accounting is established work. This study uses a scalar secant of a penalty potential.
* [Day 006 at release](https://github.com/Vishnx18/Damper-Phase-Atlas/tree/548a007fe96eb3b09c4fb690d0b0a8d36a67568a) screens free response until touch. Day 005 covers linear steady response. Days 001–004 study static trusses. No equivalent study appeared in the accessible owner inventory.

## Testable difference

Repeat the entire catalogue once with the worst free phase alone and once with each liner's own 12-phase envelope. Compare both decisions against independent event-located extrema. Record signed histories and energy balance through re-entry. For the selected example the shortcut accepts 20 kN/m but the envelope rejects it. This is a deliberately selected sensitivity case from exploratory sweeps of gap and duration, not a prevalence estimate. The reviewed descriptions did not document this complete workflow. Search indexing, abstracts and public descriptions are incomplete. No priority or worldwide uniqueness claim.
