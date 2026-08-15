---
name: Reproducibility Issue
about: Report a replication failure, random seed inconsistency, or environment mismatch
title: "[REPRO] "
labels: reproducibility
assignees: ''
---

**Reproducibility Step**
- [ ] Environment installation (`requirements.txt` / `package.json`)
- [ ] End-to-end synthesis script execution (`src/final/phase17_final_synthesis.py`)
- [ ] Automated unit test discovery (`python -m unittest discover tests`)
- [ ] JSON reproduction package verification

**Observed vs Expected Output**
- Expected Result: [e.g. mu_hat = 0.985 +- 0.259, Z = 3.820 sigma]
- Observed Result: [e.g. divergence, different seed output, error]

**Environment Details**
- Operating System & Architecture:
- Python Version & exact package versions (`pip list`):
- Random Seed(s) tested:
