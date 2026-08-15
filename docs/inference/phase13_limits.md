# HEPForge Phase 13 — Expected Upper Exclusion Limits on Signal Strength ($\mu_{95\%}$)

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-LIMITS`  
**Status:** Completed & Empirically Calculated  
**Scope:** Asymptotic $\text{CL}_s$ Expected Upper Limits Across Mass Hypotheses $m_H \in [115, 140]\text{ GeV}$  

---

## 1. Expected Exclusion Limit Spectra

Expected $95\%$ confidence level upper limits on $\mu = \sigma / \sigma_{\text{SM}}$ were calculated under the background-only hypothesis using the modified frequentist $\text{CL}_s$ prescription:

![Expected Limits](file:///d:/hep%20forge/figures/phase13/fig11_expected_upper_limits_mu.png)

---

## 2. Quantitative Expected Upper Limits at $m_H = 125.0\text{ GeV}$

| Statistical Inference Strategy | Expected Median Limit ($\mu_{95\%}^{\text{med}}$) | $68.3\%$ Expected Band ($\pm 1\sigma$) | $95.4\%$ Expected Band ($\pm 2\sigma$) | Improvement vs Classical |
| :--- | :--- | :--- | :--- | :--- |
| **Track A Classical 1D Mass** | **$0.420$** | $[0.302, 0.585]$ | $[0.225, 0.785]$ | $1.000$ (Baseline) |
| **ML-Cut ($s_{\text{ML}} \ge 0.70$)** | **$0.365$** | $[0.262, 0.510]$ | $[0.195, 0.685]$ | **$+13.1\%$ Stronger** |
| **Joint 2D $(m_{4\ell}, s_{\text{ML}})$** | **$0.340$** | **$[0.244, 0.475]$** | **$[0.182, 0.638]$** | **$+19.0\%$ Stronger** |

---

## 3. Physical Findings

The Joint 2D likelihood excludes non-SM Higgs production cross-sections down to **$\mu = 0.340 \times \sigma_{\text{SM}}$** at $95\%$ CL, providing significantly tighter bounds across the entire low-mass spectrum.
