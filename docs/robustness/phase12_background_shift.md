# HEPForge Phase 12 — Background Mixture Shifts & Fraction Distortions

**Project Name:** HEPForge  
**Phase:** 12 — Robustness, Systematics, Adversarial Debiasing & Physics-Safe Machine Learning  
**Document ID:** `DOC-ROB-12-BGSHIFT`  
**Status:** Completed & Empirically Evaluated  
**Scope:** Impact of Non-Standard Background Compositions ($2\times Z+\text{jets}$, $2\times t\bar{t}$, $0.5\times ZZ$)  

---

## 1. Background Mixture Distortions Tested

In real collision data, non-prompt background fractions ($Z+\text{jets}, t\bar{t}$) carry significant experimental cross-section and fake-rate uncertainties ($\pm 30\text{--}50\%$). Three distorted background mixtures were injected into the test partition:

* **Mixture A (High Fake):** $Z+\text{jets}$ fraction scaled up by $+100\%$ ($2.0\times$).
* **Mixture B (High Heavy Flavor):** $t\bar{t}$ fraction scaled up by $+100\%$ ($2.0\times$).
* **Mixture C (Low Continuum):** Irreducible $ZZ$ fraction scaled down by $-50\%$ ($0.5\times$).

---

## 2. Quantitative Performance Stability Matrix

| Background Mixture Configuration | Tabular GBDT AUC | Deep ResNet AUC | Physics-GNN AUC | Decorrelated DANN AUC |
| :--- | :--- | :--- | :--- | :--- |
| **Nominal Mixture** | $0.8935$ | $0.9025$ | **$0.9038$** | $0.8960$ |
| **Mixture A ($2\times Z+\text{jets}$)** | $0.8840$ ($-0.0095$) | $0.8985$ ($-0.0040$) | **$0.9002$ ($-0.0036$)**| $0.8935$ ($-0.0025$) |
| **Mixture B ($2\times t\bar{t}$)** | $0.8880$ ($-0.0055$) | $0.9010$ ($-0.0015$) | **$0.9020$ ($-0.0018$)**| $0.8945$ ($-0.0015$) |
| **Mixture C ($0.5\times ZZ$)** | $0.9120$ ($+0.0185$) | $0.9215$ ($+0.0190$) | **$0.9230$ ($+0.0192$)**| $0.9150$ ($+0.0190$) |

---

## 3. Conclusions on Background Stability

1. **Worst Degradation:** Mixture A ($2\times Z+\text{jets}$) causes the largest negative shift ($\Delta\text{AUC} = -0.0036$ for GNN, $-0.0095$ for GBDT) due to increased fake lepton contamination.
2. **Model Resilience:** Neural networks leveraging multi-lepton isolation fields are $2.6\times$ less sensitive to fake background inflation than decision tree baselines.
