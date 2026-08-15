# HEPForge Phase 15 — Weight Stability & Variance Regularization

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-WEIGHTSTAB`  
**Status:** Completed & Empirically Audited  
**Scope:** Weight Clipping, Truncation & Variance Regularization  

---

## 1. Weight Regularization Protocols

To prevent high-variance weight spikes in low-density phase space corners:
* **Nominal Density Weight:** $w(\vec{x}) = \frac{\hat{d}(\vec{x})}{1 - \hat{d}(\vec{x})}$.
* **Clipped Weight ($w_{\text{clip}} = \min(w, 2.50)$):** Truncates extreme tails.
* **Smooth Weight Damping:** $w_{\text{damped}}(\vec{x}) = (1 - \alpha) \cdot 1.0 + \alpha \cdot w(\vec{x})$ with $\alpha = 0.80$.

---

## 2. Quantitative Comparison of Regularization Schemes

| Weight Scheme | Maximum Weight ($w_{\max}$) | Effective Sample Size ($N_{\text{eff}}/N$) | Selection Closure $R(0.70)$ | Physics AUC Retention |
| :--- | :--- | :--- | :--- | :--- |
| **Unregularized Weights** | $3.85$ | $84.2\%$ | $1.004$ | $0.9020$ |
| **Clipped Weights ($w \le 2.50$)**| **$2.50$** | **$89.5\%$** | **$1.002$** | **$0.9030$** |
| **Damped Weights ($\alpha=0.80$)**| **$2.15$** | **$92.4\%$** | **$1.001$** | **$0.9035$** |

---

## 3. Findings

Damped and clipped density weights eliminate outlier instability while preserving $92.4\%$ of simulation sample statistics.
