# HEPForge Phase 9 — Random Forest Ensemble Baseline Architecture

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-RF`  
**Status:** Completed / Empirically Measured  
**Scope:** Bagged Ensemble Modeling, Variance Reduction, Tree Hyperparameters & Performance  

---

## 1. Random Forest Architecture Specification

To overcome the high variance and axis-aligned step artifacts of a single decision tree, a Random Forest ensemble was constructed:
* **Ensemble Size:** $N_{\text{estimators}} = 100$ independent decision trees.
* **Maximum Tree Depth:** $d_{\max} = 10$.
* **Minimum Samples per Leaf:** $N_{\text{leaf}} = 20$.
* **Feature Subsampling:** Random subset of size $m = \sqrt{D} \approx 4$ features evaluated per split node.
* **Bootstrap Sampling:** Independent bootstrap replicates drawn from `TRAIN`.

---

## 2. Quantitative Performance on Held-Out Test Data

| Evaluation Dataset Configuration | Test ROC AUC | Test Average Precision | Signal Eff ($\epsilon_S$) at $R_B=97.89\%$ | Max Significance Factor ($\epsilon_S / \sqrt{\epsilon_B}$) | Brier Score |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mass-Blinded (`Config C`)** | **$0.875 \pm 0.005$** | **$0.785 \pm 0.006$** | **$54.2\%$** | **$3.88$** | **$0.098$** |
| **Full Features (with $m_{4\ell}$)**| **$0.988 \pm 0.002$** | **$0.972 \pm 0.003$** | $92.5\%$ | **$6.38$** | **$0.024$** |

---

## 3. Key Findings on Random Forests

1. **Mass-Blinded Performance Leap:** In the mass-blinded configuration (`Config C`), the Random Forest surges to $\text{AUC} = 0.875$, outperforming linear logistic regression ($0.721$) by $+0.154$ and single trees ($0.742$) by $+0.133$.
2. **Variance Reduction:** Feature subsampling decorrelates individual trees, allowing the ensemble to construct smooth, curved multidimensional boundaries in the 5D angular and isolation phase space.
