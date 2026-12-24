# Damper-Stop-Selector

**Day 007 · Advanced Engineering 365 · Computational mechanics**
Vishnu Karthick Pandian C · B.Tech Mechanical Engineering · Amrita Vishwa Vidyapeetham, Coimbatore

A phase that maximizes unrestricted travel can miss the largest compression after contact. This standalone lab compares the shortcut against 12 phases for each of five elastic liners, then chooses the smallest peak force within the compression budget.

In the synthetic example, the shortcut accepts 20 kN/m at 1.747 mm. Another starting phase reaches 1.838 mm, exceeding the 1.8 mm budget. The sampled choice is 40 kN/m at 52.097 N. The model cannot predict backing-plate impact or certify a design.

## Run locally

Use Node 24 and Python 3.12 for the reference.

```sh
npm ci --offline --ignore-scripts --no-audit
npm run build
npm test
node src/cli.js examples/startup.json
npm run bench
python -m pip install -r tests/requirements.txt
python tests/reference.py
```

Open dist/index.html offline. Inspect 20 then 40 kN/m, move usable depth to 1.85 mm and export the paired histories. For browser tests install playwright==1.62.0 and Chromium with `python -m playwright install --with-deps chromium`, then run `python tests/browser.py`.

## Evidence

[Comparison](NOVELTY.md) · [Reference output](benchmarks/reference.json) · [Performance](benchmarks/results.json)

AI-assisted implementation, experiments, writing and tests. No personal implementation or learning credit inferred. The visual shell, build and CI conventions adapt [Day 006](https://github.com/Vishnx18/Damper-Phase-Atlas/tree/548a007fe96eb3b09c4fb690d0b0a8d36a67568a). The solver stands alone. No external data or runtime services.
