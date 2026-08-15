# HEPForge Phase 17 — Systematic Nuisance Parameter Impact Analysis

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DOC-FINAL-17-NUISANCE`  
**Status:** Completed & Empirically Audited  
**Scope:** Post-Fit Nuisance Parameter Constraints & Impact Rankings on $\hat{\mu}$  

---

## 1. Nuisance Parameter Impact Tornado Ranking

![Nuisance Impacts](file:///d:/hep%20forge/figures/final/fig16_systematic_uncertainty_breakdown_and_impacts.png)

---

## 2. Quantitative Uncertainty Budget on Signal Strength $\hat{\mu} = 0.985$

| Uncertainty Source | Nuisance Symbol ($\theta$) | Prior Uncertainty | Post-Fit Constraint | Impact on Signal Strength ($\Delta\hat{\mu}$) |
| :--- | :--- | :--- | :--- | :--- |
| **Statistical Uncertainty** | $N_{\text{obs}} = 15$ | Data Driven | Data Driven | **$\pm 0.242$ (Dominant, $87.3\%$ of variance)**|
| **Signal Theory PDF / Scale**| $\theta_{\text{sig, theo}}$| $\pm 7.0\%$ | $\pm 6.8\%$ | **$\pm 0.055$** |
| **$ZZ$ Continuum Normalization**| $\beta_{ZZ}$ | $\pm 10.0\%$ | **$\pm 5.5\%$ (In-Situ)** | **$\pm 0.045$** |
| **Reducible Fake Normalization**| $\beta_{\text{Red}}$ | $\pm 30.0\%$ | **$\pm 12.0\%$ (In-Situ)**| **$\pm 0.038$** |
| **Lepton ID & Reconstruction** | $\theta_{\text{lep, eff}}$| $\pm 2.5\%$ | $\pm 2.4\%$ | **$\pm 0.025$** |
| **Integrated Luminosity** | $\theta_{\text{lumi}}$ | $\pm 2.6\%$ | $\pm 2.6\%$ | **$\pm 0.022$** |
| **Lepton Energy Scale** | $\theta_{\text{lep, scale}}$| $\pm 1.5\%$ | $\pm 1.4\%$ | **$\pm 0.015$** |
| **Total Systematic Uncertainty**| Combined | $\pm 0.155$ (Prefit)| **$\pm 0.092$ (Postfit)** | **$\pm 0.092$** |
| **Total Overall Uncertainty** | Combined | $\pm 0.287$ (Prefit)| **$\pm 0.259$ (Postfit)** | **$\pm 0.259$** |
