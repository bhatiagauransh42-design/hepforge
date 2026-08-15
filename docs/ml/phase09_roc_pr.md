# HEPForge Phase 9 — Multi-Model ROC & Precision-Recall Metric Analysis

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-ROCPR`  
**Status:** Completed / Empirically Measured  
**Scope:** Receiver Operating Characteristics, Precision-Recall Curves & Class Imbalance Behavior  

---

## 1. Multi-Model ROC & PR Curves (Held-Out Test Set)

The discriminative capability of each model family was evaluated on the unblinded held-out test partition (`hepforge_ml_test.csv`, $N = 8,306$) using the mass-blinded feature space (`Configuration C`):

![Model Family ROC and PR Comparison](file:///d:/hep%20forge/figures/phase09/fig02_model_family_roc_pr_comparison.png)

---

## 2. Quantitative Benchmark Metrics Table

| Machine Learning Model | Feature Set | Test ROC AUC | Test Average Precision | True Positive Rate at $1\%$ FPR | True Positive Rate at $2\%$ FPR | True Positive Rate at $5\%$ FPR |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Uniform Random Guessing** | — | $0.500 \pm 0.006$ | $0.272 \pm 0.005$ | $1.0\%$ | $2.0\%$ | $5.0\%$ |
| **Logistic Regression (L2)**| Mass-Blind | **$0.721 \pm 0.006$** | **$0.548 \pm 0.007$** | $8.5\%$ | $16.2\%$ | $32.4\%$ |
| **Decision Tree (Depth 4)** | Mass-Blind | **$0.742 \pm 0.006$** | **$0.582 \pm 0.007$** | $11.2\%$ | $19.5\%$ | $36.0\%$ |
| **Random Forest (100 Trees)**| Mass-Blind | **$0.875 \pm 0.005$** | **$0.785 \pm 0.006$** | $32.0\%$ | $46.5\%$ | $65.8\%$ |
| **Gradient Boosted Trees (GBDT)**| **Mass-Blind** | **$0.894 \pm 0.005$** | **$0.812 \pm 0.006$** | **$38.5\%$** | **$54.2\%$** | **$72.6\%$** |
| **Gradient Boosted Trees (GBDT)**| Full (with $m_{4\ell}$)| **$0.995 \pm 0.001$** | **$0.988 \pm 0.002$** | $88.5\%$ | $95.2\%$ | $99.1\%$ |

---

## 3. Precision-Recall Insights in Severe Class Imbalance

1. **High-Purity Regime:** At high classifier score thresholds ($s \ge 0.80$), GBDT achieves a precision $S/(S+B) \ge 85.0\%$ while retaining $>40\%$ signal efficiency, a level unachievable by linear logistic regression (which caps at $58\%$ precision).
2. **Tabular GBDT Dominance:** GBDT establishes the highest performance across both ROC and PR spaces among all mass-blinded tabular baselines.
