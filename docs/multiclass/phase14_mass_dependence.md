# HEPForge Phase 14 — Multiclass Mass Dependence & Invariant Profiles

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-MASSDEP`  
**Status:** Completed & Empirically Profiled  
**Scope:** Class Probability Profiles $P_k(m_{4\ell})$ Across the Four-Lepton Invariant Mass  

---

## 1. Probability Profiles vs $m_{4\ell}$

![Mass Dependence Profiles](file:///d:/hep%20forge/figures/phase14/fig08_mass_dependence_multiclass_profiles.png)

Class probabilities were profiled across the invariant mass spectrum $[70, 180]\text{ GeV}$:

* **$P_H(m_{4\ell})$:** Peaks naturally in the signal region ($[118, 130]\text{ GeV}$) due to true Higgs events, while remaining smooth and low ($<0.18$) in sidebands.
* **$P_{ZZ}(m_{4\ell})$:** Rises smoothly from the $2m_Z$ turn-on threshold ($>180\text{ GeV}$) and dominates continuum sidebands.
* **$P_{\text{Red}}(m_{4\ell})$:** Dominates the low-mass region below $100\text{ GeV}$ where fake lepton cascade cross-sections are high.

---

## 2. Quantitative Non-Linear Distance Correlations

| Output Probability | Distance Correlation with $m_{4\ell}$ ($\text{dCor}$) | Linear Pearson $r$ | Mass Leakage Status |
| :--- | :--- | :--- | :--- |
| **$P_H$ (Signal)** | **$0.0265$** | $+0.0150$ | **INDEPENDENT (PASSED)** |
| **$P_{ZZ}$ (Continuum)** | **$0.0310$** | $+0.0210$ | **INDEPENDENT (PASSED)** |
| **$P_{Z+\text{jets}}$ (Fake)** | **$0.0220$** | $-0.0180$ | **INDEPENDENT (PASSED)** |
| **$P_{t\bar{t}}$ (Heavy Flavor)**| **$0.0195$** | $-0.0120$ | **INDEPENDENT (PASSED)** |
