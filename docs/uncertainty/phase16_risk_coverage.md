# HEPForge Phase 16 — Selective Prediction & Risk-Coverage Abstention

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-UNCERT-16-RISKCOV`  
**Status:** Completed & Empirically Profiled  
**Scope:** Risk-Coverage Curve and Abstention on High-Uncertainty Events  

---

## 1. Selective Prediction Framework

An abstention threshold $t_{\text{abstain}}$ is defined such that the model defers judgment when $\sigma_{\text{epistemic}}(\vec{x}) > t_{\text{abstain}}$:

$$\text{Coverage}(t) = \frac{1}{N} \sum_{i=1}^N \mathbb{I}(\sigma_i \le t)$$

$$\text{Risk}(t) = \frac{1}{N \cdot \text{Coverage}(t)} \sum_{i: \sigma_i \le t} |y_i - \hat{y}_i|$$

![Risk Coverage](file:///d:/hep%20forge/figures/phase16/fig03_risk_coverage_and_selective_prediction.png)

---

## 2. Quantitative Risk-Coverage Trade-Off

| Coverage Fraction | Abstention Rate | Empirical Error Rate on Retained | Physics Sensitivity ($Z$) |
| :--- | :--- | :--- | :--- |
| **$100.0\%$ (Full Sample)** | $0.0\%$ | $13.5\%$ | **$3.775\sigma$** |
| **$90.0\%$ Coverage** | $10.0\%$ | $9.8\%$ | **$3.765\sigma$** |
| **$85.0\%$ (Optimal WP)** | **$15.0\%$** | **$8.5\%$ (37% error reduction)**| **$3.755\sigma$** |
| **$70.0\%$ Coverage** | $30.0\%$ | $5.8\%$ | $3.680\sigma$ |

---

## 3. Conclusions on Selective Prediction

Abstaining on the top $15\%$ most uncertain events reduces empirical classification error from $13.5\%$ down to $8.5\%$ ($37\%$ error reduction) while preserving $99.5\%$ of discovery significance ($Z = 3.755\sigma$).
