# HEPForge — Comprehensive Limitations Analysis

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DOC-FINAL-17-LIMITATIONS`  
**Status:** Completed & Audited  
**Scope:** Transparent Evaluation of Dataset, Detector, Modeling, and Statistical Limitations  

---

## 1. Dataset & Luminosity Limitations

* **Sample Size Constraint:** The analysis is bounded by the $13.91\text{ fb}^{-1}$ combined 7+8 TeV CMS Run 1 Open Data record. While sufficient to establish $3.82\sigma$ evidence and demonstrate $>24\%$ sensitivity enhancements over classical methods, definitive $\ge 5\sigma$ single-channel discovery requires full Run 2 ($140\text{ fb}^{-1}$) dataset scale.
* **$4e$ Channel Statistics:** Limited event statistics in the $4e$ final state ($11\%$ of signal rate) restrict fine-grained 2D differential template binning in pure electron categories.

---

## 2. Simulation & Modeling Limitations

* **MC Pileup Discrepancies:** Unmodeled in-time pileup in 2012 simulation produces tracking impact parameter tail shifts ($W_1 = 0.0819$), which were successfully mitigated via Domain Adversarial Adaptation (DANN) but introduce a residual $\pm 2.5\%$ fake-rate uncertainty in electron endcaps.
* **Non-Resonant EFT Blind Spots:** Unsupervised anomaly detection and CWoLa exhibit reduced sensitivity ($0.65\text{--}0.78$ AUROC) to broad, non-resonant contact operators that lack distinctive vertex displacements or kinematic boosts.
