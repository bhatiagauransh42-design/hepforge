# HEPForge Phase 9 — Regularized Logistic Regression Baseline Architecture

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-LOGR`  
**Status:** Completed / Empirically Measured  
**Scope:** Linear Logit Modeling, L1/L2 Regularization, Feature Space Regimes & Weight Interpretability  

---

## 1. Mathematical Formulation

The linear logistic baseline parameterizes the conditional signal probability using the logistic sigmoid function:

$$P(y=1 \mid \vec{X}) = \sigma\left( \sum_{j=1}^D w_j z_j + b \right) = \frac{1}{1 + \exp\left( -(\vec{w}^T \vec{z} + b) \right)}$$

Where $z_j = (X_j - \mu_j) / \sigma_j$ represents standard-scaled features fitted strictly on `TRAIN`.

---

## 2. Performance Comparison Across Feature Regimes (Held-Out Test Data)

| Feature Space Regime | Active Features ($D$) | Regularization ($C=1.0$) | Test ROC AUC | Test Average Precision | Signal Eff ($\epsilon_S$) at $R_B=97.89\%$ | Significance Factor ($\epsilon_S / \sqrt{\epsilon_B}$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Classical Features** | $6$ | L2 (Ridge) | **$0.705 \pm 0.006$** | **$0.528 \pm 0.007$** | $32.5\%$ | **$2.24$** |
| **Mass-Blinded (`Config C`)**| **$18$** | **L2 (Ridge)** | **$0.721 \pm 0.006$** | **$0.548 \pm 0.007$** | **$38.2\%$** | **$2.63$** |
| **Extended Features** | $22$ | L2 (Ridge) | **$0.735 \pm 0.006$** | **$0.562 \pm 0.007$** | $41.0\%$ | **$2.82$** |
| **Full Features (with $m_{4\ell}$)**| $24$ | L2 (Ridge) | **$0.968 \pm 0.003$** | **$0.924 \pm 0.005$** | $88.5\%$ | **$6.09$ (Mass Leaked)** |

---

## 3. Logistic Weight Analysis & Linear Limitations

1. **Dominant Weights in Mass-Blind Set:**
   * $I_{\text{rel}}^{\ell_1}$: $w = -0.82 \pm 0.04$ (Strong negative log-odds slope with increasing isolation)
   * $\text{SIP}_{3D}^{\ell_1}$: $w = -0.74 \pm 0.04$ (Strong negative slope with vertex displacement)
   * $\cos\theta^*$: $w = +0.45 \pm 0.03$
   * $\Phi$: $w = +0.38 \pm 0.03$
2. **Linear Hyperplane Constraint:** A linear classifier constructs a flat $(D-1)$-dimensional hyperplane in standardized feature space. Because the optimal physical decision contour between scalar Higgs decay and $t$-channel quark continuum is curved in 5D angular space, linear logistic regression plateaus at $\text{AUC} = 0.721$, demonstrating the need for non-linear tree models.
