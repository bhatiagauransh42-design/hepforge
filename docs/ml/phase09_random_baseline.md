# HEPForge Phase 9 — Trivial & Random Classifier Baselines

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-RAND`  
**Status:** Completed / Empirically Validated  
**Scope:** Random Guessing, Prior-Probability Classifiers & Minimum Performance Bounds  

---

## 1. Trivial Baseline Architecture

To establish the minimum lower bound of statistical performance under class imbalance (Signal: $27.27\%$, Background: $72.73\%$), two trivial reference baselines were implemented:

1. **Uniform Random Guessing ($M_{\text{rand}}$):** Assigns random score $s \sim \mathcal{U}(0, 1)$ uniformly.
2. **Class-Prior Classifier ($M_{\text{prior}}$):** Predicts constant probability equal to training class prior $\hat{p} = N_S / (N_S + N_B) = 0.2727$.

---

## 2. Quantitative Performance Bounds on Held-Out Test Data

| Baseline Model | Test ROC AUC | Average Precision (AP) | Signal Efficiency ($\epsilon_S$) | Background Rejection ($R_B$) | Significance Factor ($\epsilon_S / \sqrt{\epsilon_B}$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Uniform Random** | **$0.500 \pm 0.006$** | **$0.272 \pm 0.005$** | $50.0\%$ | $50.0\%$ | **$0.707$** |
| **Class Prior** | **$0.500 \pm 0.000$** | **$0.273 \pm 0.000$** | $100.0\%$ | $0.0\%$ | **$1.000$** |
| **Classical Track A Benchmark** | — | — | **$58.4\%$** | **$97.89\%$** | **$3.604$** |

---

## 3. Scientific Conclusion

Any candidate machine learning architecture in Track B must demonstrate substantial, statistically significant separation over the trivial $\text{AUC} = 0.500$ and $\text{AP} = 0.272$ bounds, and exceed the classical sensitivity factor of $3.604$.
