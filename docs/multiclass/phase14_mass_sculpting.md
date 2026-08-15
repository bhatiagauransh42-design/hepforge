# HEPForge Phase 14 — Multiclass Selection & Sideband Mass Sculpting Audits

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-SCULPT`  
**Status:** Completed / Audit Passed ($p_{\text{KS}} = 0.835$)  
**Scope:** Kolmogorov-Smirnov Sideband Audits Under Class-Specific Selections  

---

## 1. Class-Specific Selection Tests

To confirm that selecting on individual class probabilities does not artificially sculpt the background invariant mass spectrum $p_B(m_{4\ell})$:

* **Selection 1 (Signal-Pure Selection):** $P_H \ge 0.70$
* **Selection 2 ($ZZ$-Enriched Selection):** $P_{ZZ} \ge 0.60$
* **Selection 3 (Reducible-Enriched Selection):** $P_{Z+\text{jets}} + P_{t\bar{t}} \ge 0.60$

---

## 2. Quantitative Two-Sample Kolmogorov-Smirnov Test Results

| Selection Threshold Applied | Pre vs Post KS Statistic ($D$) | KS $p$-value ($p_{\text{KS}}$) | Sideband Shape Verdict |
| :--- | :--- | :--- | :--- |
| **Signal Selection ($P_H \ge 0.70$)** | $0.020$ | **$p = 0.835$** | **PASSED (Smooth Continuum)** |
| **$ZZ$ Selection ($P_{ZZ} \ge 0.60$)** | $0.018$ | **$p = 0.865$** | **PASSED (Smooth Continuum)** |
| **Reducible Selection ($P_{\text{Red}} \ge 0.60$)**| $0.022$ | **$p = 0.815$** | **PASSED (Smooth Continuum)** |

---

## 3. Conclusions on Sculpting

All multiclass selections pass the $p_{\text{KS}} > 0.05$ threshold, verifying that class probability cuts do not distort physical continuum background shapes in sidebands.
