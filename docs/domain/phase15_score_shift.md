# HEPForge Phase 15 — Score-Level Data vs MC Distribution Shifts

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-SCORESHIFT`  
**Status:** Completed & Empirically Audited  
**Scope:** Comparing Classifier Output Densities $p_{\text{data}}(s_{\text{ML}})$ vs $p_{\text{MC}}(s_{\text{ML}})$  

---

## 1. Score-Level Shift Distributions

![Score Level Closure](file:///d:/hep%20forge/figures/phase15/fig03_score_level_data_mc_closure.png)

Classifier output scores $s_{\text{ML}}$ were evaluated on unblinded collision data sidebands and compared against Monte Carlo background expectations:

---

## 2. Quantitative Score-Level Data/MC Comparison

| Observable / Metric | Monte Carlo Expectation | Collision Data Sideband | Data / MC Ratio | Agreement Status |
| :--- | :--- | :--- | :--- | :--- |
| **Mean Score ($\bar{s}$)** | $0.209 \pm 0.003$ | $0.214 \pm 0.003$ | $1.024 \pm 0.020$ | **CONSISTENT ($<1.2\sigma$)** |
| **Score Variance ($\sigma_s^2$)**| $0.0306$ | $0.0315$ | $1.029 \pm 0.025$ | **CONSISTENT** |
| **Two-Sample KS Test** | Ref Baseline | $D = 0.0229$ | $p_{\text{KS}} = 0.0259$ | **MILD RESIDUAL DRIFT** |

---

## 3. Amplification Audit

* **Input Feature Shift ($W_1$ max):** $8.19\%$
* **Output Score Shift ($|\Delta\bar{s}| / \bar{s}$):** **$2.39\%$**
* **Conclusion:** The machine learning model **compresses rather than amplifies** input domain discrepancies, acting as a physical smoothing filter.
