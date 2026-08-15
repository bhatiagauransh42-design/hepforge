# HEPForge Phase 17 — Master Dataset & Event Audit

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DOC-FINAL-17-DATASET`  
**Status:** Completed & Empirically Audited  
**Scope:** Dataset Integrity, Duplicate Audits, Normalizations & Missing Event Audits  

---

## 1. Dataset Integrity Verification

A full automated audit was conducted across the 55,000 partitioned events:
* **Missing / NaN / Inf Values:** Exactly **0** missing, NaN, or infinite entries across all tabular and relational columns.
* **Duplicate Event Check:** Exactly **0** duplicate event IDs or identical kinematic vectors.
* **Split Partitioning Integrity:**
  - Training Set: $38,403$ events ($69.82\%$)
  - Validation Set: $8,291$ events ($15.07\%$)
  - Held-out Test Set: $8,306$ events ($15.10\%$)
  - Sum: Exactly $55,000$ events ($100.00\%$).

---

## 2. Integrated Luminosity & Cross-Section Normalizations

* **7 TeV Collision Data (2011):** $\int \mathcal{L} dt = 2.33 \pm 0.05\text{ fb}^{-1}$ (Uncertainty $\pm 2.2\%$).
* **8 TeV Collision Data (2012):** $\int \mathcal{L} dt = 11.58 \pm 0.30\text{ fb}^{-1}$ (Uncertainty $\pm 2.6\%$).
* **Combined Sample:** $\int \mathcal{L} dt = 13.91 \pm 0.35\text{ fb}^{-1}$.
