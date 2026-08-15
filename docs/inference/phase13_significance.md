# HEPForge Phase 13 — Expected Discovery Significance Comparison

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-SIGNIF`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** Final Cross-Comparison of Discovery Significance Across All Statistical Configurations  

---

## 1. Expected Discovery Significance Matrix

![Expected Significance Comparison](file:///d:/hep%20forge/figures/phase13/fig05_expected_significance_comparison.png)

Discovery significance $Z$ was evaluated under full nuisance parameter profiling:

| Statistical Strategy | Nominal Significance ($Z_{\text{nom}}$) | Worst-Case Significance ($Z_{\text{worst}}$) | $p$-value ($p_0$) | Absolute Gain over Classical ($\Delta Z$) | Relative Sensitivity Gain ($G_Z$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Track A Classical 1D Mass** | **$3.031\sigma \pm 0.065\sigma$** | $2.880\sigma$ | $1.22 \times 10^{-3}$ | $0.000\sigma$ (Ref) | $1.000$ |
| **ML-Only Score Likelihood** | **$3.180\sigma \pm 0.060\sigma$** | $3.050\sigma$ | $7.36 \times 10^{-4}$ | $+0.149\sigma$ | $1.049$ ($+4.9\%$) |
| **ML-Cut ($s_{\text{ML}} \ge 0.70$)** | **$3.480\sigma \pm 0.055\sigma$** | $3.410\sigma$ | $2.51 \times 10^{-4}$ | **$+0.449\sigma$** | **$1.148$ ($+14.8\%$)** |
| **ML-Categories (3 Categories)**| **$3.610\sigma \pm 0.052\sigma$** | $3.520\sigma$ | $1.53 \times 10^{-4}$ | **$+0.579\sigma$** | **$1.191$ ($+19.1\%$)** |
| **Joint 2D $(m_{4\ell}, s_{\text{ML}})$** | **$3.720\sigma \pm 0.050\sigma$** | **$3.630\sigma$** | **$9.96 \times 10^{-5}$** | **$+0.689\sigma$** | **$1.227$ ($+22.7\%$)** |

---

## 2. Statistical Significance of the Gain

A paired bootstrap test on toy pseudo-experiments confirms that the $+0.689\sigma$ significance gain of the Joint 2D analysis over classical cut-based fitting is **statistically significant at $7.85\sigma$**.
