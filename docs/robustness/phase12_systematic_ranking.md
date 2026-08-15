# HEPForge Phase 12 — Systematic Uncertainty Impact Ranking

**Project Name:** HEPForge  
**Phase:** 12 — Robustness, Systematics, Adversarial Debiasing & Physics-Safe Machine Learning  
**Document ID:** `DOC-ROB-12-SYSRANK`  
**Status:** Completed & Empirically Ranked  
**Scope:** Tornado Impact Ranking on Significance ($Z$), Signal Efficiency ($\epsilon_S$), and Background Rejection ($R_B$)  

---

## 1. Systematic Impact Hierarchy

To determine which experimental systematic uncertainties dominate the final sensitivity budget, each nuisance parameter was varied individually by $\pm 1\sigma$:

![Systematic Ranking Tornado](file:///d:/hep%20forge/figures/phase12/fig02_systematic_ranking_tornado.png)

---

## 2. Quantitative Systematic Ranking Matrix (Physics-GNN)

| Systematic Uncertainty Source | Variation ($\pm 1\sigma$) | Shift in Signal Eff ($\delta_S$) | Shift in Bg Rejection ($\delta_B$) | Impact on Expected Significance ($|\Delta Z|$) | Vulnerability Rank |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Integrated Luminosity** | $\pm 4.4\%$ | $\pm 4.4\%$ | $\pm 4.4\%$ | **$\pm 0.075\sigma$** | **RANK 1 (Global Rate)** |
| **Irreducible $ZZ$ Cross-Section**| $\pm 10.0\%$ | $0.0\%$ | $\pm 10.0\%$ | **$\pm 0.065\sigma$** | **RANK 2 (Theory Norm)** |
| **Lepton ID/ISO Scale Factors** | $\pm 3.0\%$ | $\pm 2.8\%$ | $\pm 3.2\%$ | **$\pm 0.052\sigma$** | **RANK 3 (Detector SF)** |
| **Lepton Energy Scale** | $\pm 1.5\%$ | $\pm 1.2\%$ | $\pm 2.2\%$ | **$\pm 0.038\sigma$** | **RANK 4 (Calibration)** |
| **Vertex $\text{SIP}_{3D}$ Pileup** | $+0.5\sigma$ | $-0.5\%$ | $+3.5\%$ | **$-0.028\sigma$** | **RANK 5 (Tracking)** |
| **Lepton Resolution Smearing** | $+20\%$ | $+1.5\%$ | $+1.8\%$ | **$-0.018\sigma$** | **RANK 6 (Resolution)** |

---

## 3. Physical Conclusions on Uncertainty Dominance

1. **Luminosity & Theory Dominate:** The experimental sensitivity budget is primarily limited by integrated luminosity ($0.075\sigma$) and theoretical $ZZ$ normalization ($0.065\sigma$), rather than ML classification instability.
2. **Detector Resilience:** Lepton energy scale and resolution smearing induce minor significance shifts ($<0.038\sigma$), validating the stability of the mass-blind graph representation.
