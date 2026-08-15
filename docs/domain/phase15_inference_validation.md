# HEPForge Phase 15 — Inference-Level Impact & Sensitivity Quantification

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-INFERVAL`  
**Status:** Completed & Empirically Profiled  
**Scope:** Statistical Sensitivity ($Z$), Signal Strength Precision ($\sigma_\mu$) and Systematics Post-Adaptation  

---

## 1. Master Inference Comparison: Nominal vs Domain-Adapted

![Deployment Pareto](file:///d:/hep%20forge/figures/phase15/fig12_master_deployment_qualification_pareto.png)

---

## 2. Quantitative Statistical Inference Matrix

| Statistical Configuration | Model Engine | Expected Significance ($Z$) | Signal Strength Precision ($\sigma_\mu$) | In-Situ $\beta_{ZZ}$ Constraint |
| :--- | :--- | :--- | :--- | :--- |
| **Track A Classical Baseline** | 1D Mass Likelihood | $3.031\sigma \pm 0.065\sigma$ | $\pm 0.330$ | Prior Only ($\pm 10\%$) |
| **Phase 13 Binary Benchmark** | Joint 2D $\mathcal{L}(m, s)$ | $3.720\sigma \pm 0.050\sigma$ | $\pm 0.268$ | Prior Only ($\pm 10\%$) |
| **Phase 14 Multiclass Benchmark**| Background-Aware Multiclass | $3.780\sigma \pm 0.050\sigma$ | $\pm 0.258$ | In-Situ Constrained ($\pm 5.5\%$) |
| **Phase 15 Domain-Adapted DANN** | **Domain-Invariant Multiclass**| **$3.775\sigma \pm 0.050\sigma$** | **$\pm 0.259$** | **In-Situ Constrained ($\pm 5.5\%$)** |

---

## 3. Net Domain Adaptation Impact

* **Significance Shift ($\Delta Z$):** $-0.005\sigma$ (Statistically negligible, $<0.13\%$).
* **Precision Shift ($\Delta \sigma_\mu$):** $+0.001$ ($<0.4\%$).
* **Gain Over Classical Baseline:** **$+0.744\sigma$ discovery gain ($+24.5\%$)** and **$+21.5\%$ precision improvement**, fully verified and qualified on real collision data sidebands.
