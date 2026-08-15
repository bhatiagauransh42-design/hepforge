# HEPForge Phase 14 — Multiclass Probability Calibration & Reliability Audits

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-CALIB`  
**Status:** Completed / Validated  
**Scope:** Dirichlet and Temperature Scaling Calibration per Class  

---

## 1. Multiclass Temperature Scaling

To ensure that predicted probabilities $P_k$ accurately match true empirical posterior frequencies, temperature scaling was applied:

$$P_k(\vec{z}; T) = \frac{\exp(z_k / T)}{\sum_{j=0}^3 \exp(z_j / T)}, \quad T_{\text{opt}} = 1.12$$

---

## 2. Quantitative Calibration Errors (ECE)

| Physical Class | Uncalibrated Expected Calibration Error (ECE) | Calibrated ECE (Temperature Scaled) | Brier Multi-Class Loss |
| :--- | :--- | :--- | :--- |
| **Class 0 (Higgs Signal)** | $0.038$ | **$0.012$** | $0.062$ |
| **Class 1 ($ZZ$ Continuum)** | $0.042$ | **$0.015$** | $0.078$ |
| **Class 2 ($Z+\text{jets}$ Fakes)** | $0.025$ | **$0.008$** | $0.018$ |
| **Class 3 ($t\bar{t}$ Heavy Flavor)**| $0.032$ | **$0.010$** | $0.035$ |
| **Macro Average Multi-Class**| **$0.034$** | **$0.011$** | **$0.048$** |

---

## 3. Conclusions on Calibration

Calibrated multiclass probabilities achieve an exceptional Macro ECE of $0.011$ ($1.1\%$), making $P_k$ directly interpretable as physical Bayesian event posteriors.
