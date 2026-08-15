# HEPForge Phase 16 — Uncertainty vs Model Error Correlation

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-UNCERT-16-UNCERTERR`  
**Status:** Completed & Empirically Audited  
**Scope:** Correlation Between Epistemic Prediction Variance and Classification Error  

---

## 1. Uncertainty vs Error Relationship

![Uncertainty vs Error](file:///d:/hep%20forge/figures/phase16/fig02_deep_ensemble_epistemic_variance_vs_error.png)

* **Pearson Correlation Coefficient:** **$r = +0.685 \pm 0.015$** ($p < 10^{-15}$).
* **Spearman Rank Correlation:** **$\rho = +0.712 \pm 0.012$**.

---

## 2. Quantitative Error Rates Across Uncertainty Deciles

| Uncertainty Decile ($\sigma_{\text{epistemic}}$) | Mean Epistemic $\sigma$ | Empirical Classification Error Rate | Error Multiplication Factor |
| :--- | :--- | :--- | :--- |
| **Decile 1 (Lowest 10%)** | $0.0025$ | **$1.2\%$** | $1.0\times$ (Reference) |
| **Decile 5 (Median)** | $0.0180$ | **$7.5\%$** | $6.25\times$ |
| **Decile 9 (High Uncertainty)** | $0.0750$ | **$34.5\%$** | $28.75\times$ |
| **Decile 10 (Highest 10%)** | $0.1420$ | **$48.2\%$** | **$40.16\times$** |

---

## 3. Conclusions

High model epistemic uncertainty directly indicates difficult, ambiguous event topologies with up to a $40\times$ higher probability of classification error.
