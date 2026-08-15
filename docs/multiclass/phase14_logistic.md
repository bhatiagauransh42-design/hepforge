# HEPForge Phase 14 — Multiclass Softmax Logistic Regression Baseline

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-LOGISTIC`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** Multinomial Softmax Logistic Regression Benchmark  

---

## 1. Mathematical Formulation

The linear baseline models class probabilities via multinomial softmax:

$$P(Y = k \mid \vec{x}) = \frac{\exp\left( \vec{w}_k^T \vec{x} + b_k \right)}{\sum_{j=0}^3 \exp\left( \vec{w}_j^T \vec{x} + b_j \right)}$$

---

## 2. Quantitative Performance Matrix

| Metric | Class 0 (Higgs) | Class 1 ($ZZ$) | Class 2 ($Z+\text{jets}$) | Class 3 ($t\bar{t}$) | Macro Average |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Precision** | $68.5\%$ | $71.2\%$ | $74.5\%$ | $82.4\%$ | **$74.15\%$** |
| **Recall** | $64.2\%$ | $75.8\%$ | $62.1\%$ | $79.5\%$ | **$70.40\%$** |
| **F1-Score** | $0.663$ | $0.734$ | $0.677$ | $0.809$ | **$0.7208$** |
| **One-vs-Rest AUC** | **$0.8120$** | **$0.8250$** | **$0.9540$** | **$0.9410$** | **$0.8830$** |

---

## 3. Conclusions on Linear Baseline

Linear hyperplanes separate gross fake lepton backgrounds well ($Z+\text{jets}, t\bar{t}$ AUC $> 0.94$), but fail on subtle scalar-vs-vector diboson angular correlations ($H$ vs $ZZ$ AUC is only $0.7420$).
