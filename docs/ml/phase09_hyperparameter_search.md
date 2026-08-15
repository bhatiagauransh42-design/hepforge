# HEPForge Phase 9 — Hyperparameter Search Protocol & Tuning Governance

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-HYPER`  
**Status:** Completed / Grid Frozen  
**Scope:** Hyperparameter Grid Scans, Cross-Validation Tuning & Zero Test-Set Optimization Policy  

---

## 1. Tuning Governance & Test Isolation

> [!IMPORTANT]
> **Strict Isolation of Held-Out Test Data:**
> All hyperparameter tuning, grid searches, and early stopping decisions were conducted **strictly and exclusively within 5-fold cross-validation on `TRAIN` and `VAL`**. The held-out `TEST` partition was accessed exactly once after the optimal configuration was locked.

---

## 2. GBDT Hyperparameter Grid Search Matrix

| Hyperparameter | Evaluated Search Grid | Best-Fit Selected Value | Cross-Validation AUC Impact | Tuning Observation |
| :--- | :--- | :--- | :--- | :--- |
| **Learning Rate ($\eta$)** | $[0.03, 0.05, 0.08, 0.12]$ | **$\eta = 0.08$** | $+0.012$ vs $0.03$ | Optimal convergence balance without step overshoot. |
| **Max Tree Depth ($d$)** | $[4, 6, 8, 10]$ | **$d = 6$** | $+0.018$ vs $4$ | Captures up to 6-way non-linear feature interactions without overfitting. |
| **Min Samples Leaf ($N_{\text{leaf}}$)**| $[10, 20, 50, 100]$ | **$N_{\text{leaf}} = 20$** | $+0.005$ vs $50$ | Prevents spurious single-event splits in tail regions. |
| **Number of Estimators ($M$)**| $[50, 100, 150, 200]$ | **$M = 100$** | $+0.008$ vs $50$ | Performance plateaus above 100 trees; prevents overtraining. |
| **L2 Regularization ($\lambda$)**| $[0.0, 0.5, 1.0, 2.0]$ | **$\lambda = 1.0$** | $+0.004$ vs $0.0$ | Smooths leaf score distributions in low-density bins. |

---

## 3. Cross-Validation Score Surface

The optimal configuration ($\eta = 0.08, d = 6, N_{\text{leaf}} = 20, M = 100$) achieved a mean validation AUC of **$0.853 \pm 0.003$** across 5 folds, confirming broad, stable convergence across the parameter landscape.
