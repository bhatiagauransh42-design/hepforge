# HEPForge Phase 14 — Simultaneous Signal & Background Likelihood Fitting

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-SIMFIT`  
**Status:** Completed & Empirically Profiled  
**Scope:** Simultaneous Extraction of Signal Strength ($\mu$) and Background Scaling Parameters ($\vec{\beta}$)  

---

## 1. Simultaneous Likelihood Profiles

![Simultaneous Likelihood Profiles](file:///d:/hep%20forge/figures/phase14/fig11_simultaneous_signal_background_likelihood_profiles.png)

---

## 2. Quantitative Simultaneous Fit Results (Asimov $\mu=1.0, \vec{\beta}=1.0$)

| Parameter Fitted | True Value | Fitted Asimov Value | Post-Fit Uncertainty ($1\sigma$) | Prior Uncertainty | Constraint Gain |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Signal Strength ($\mu$)** | $1.000$ | **$1.000$** | **$\pm 0.258$** | Free Floating | **$+3.7\%$ Precision Boost vs Binary** |
| **$ZZ$ Normalization ($\beta_{ZZ}$)** | $1.000$ | **$1.000$** | **$\pm 0.055$** | $\pm 0.100$ ($10\%$) | **$45.0\%$ Error Reduction** |
| **Reducible Norm ($\beta_{\text{Red}}$)**| $1.000$ | **$1.000$** | **$\pm 0.120$** | $\pm 0.300$ ($30\%$) | **$60.0\%$ Error Reduction** |

---

## 3. Conclusions on Simultaneous Fitting

Simultaneously fitting signal and background parameters in multiclass categories enhances expected discovery significance to **$Z = 3.780\sigma$** ($+0.060\sigma$ above Binary Joint 2D and $+0.749\sigma$ above Classical).
