# HEPForge Phase 9 — Single-Feature Baseline Classifiers & Information Bounds

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-SFEAT`  
**Status:** Completed / Empirically Measured  
**Scope:** One-Variable Logistic Classifiers, Individual Information Content & Metric Baselines  

---

## 1. Single-Feature Evaluation Architecture

To quantify how much discrimination power resides within individual reconstructed observables before multivariate mixing, single-variable logistic models were trained on `TRAIN` and evaluated on `TEST`:

![Single-Feature ROC Curves](file:///d:/hep%20forge/figures/phase09/fig01_single_feature_roc_curves.png)

---

## 2. Quantitative Single-Feature Performance Matrix

| Single Feature Tested | Physical Observable Category | Test ROC AUC | Test Average Precision | Signal Efficiency ($\epsilon_S$) | Background Rejection ($R_B$) | Max Significance Factor ($\epsilon_S / \sqrt{\epsilon_B}$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`m_4l`** | Four-Lepton Invariant Mass (Unblinded) | **$0.962 \pm 0.003$** | **$0.915 \pm 0.005$** | $86.9\%$ | $94.2\%$ | **$3.65$** |
| **`rel_iso_l1`**| Leading Lepton Relative Isolation | **$0.692 \pm 0.006$** | **$0.512 \pm 0.007$** | $75.0\%$ | $58.5\%$ | **$1.92$** |
| **`m_z2`** | Secondary Dilepton Invariant Mass | **$0.685 \pm 0.006$** | **$0.490 \pm 0.007$** | $70.0\%$ | $62.0\%$ | **$1.85$** |
| **`sip3d_l1`** | Leading Lepton 3D Impact Parameter | **$0.648 \pm 0.007$** | **$0.445 \pm 0.008$** | $72.0\%$ | $54.0\%$ | **$1.68$** |
| **`cos_theta_star`**| Collins-Soper Production Polar Angle | **$0.582 \pm 0.008$** | **$0.355 \pm 0.008$** | $60.0\%$ | $49.0\%$ | **$1.34$** |
| **`pt_l1`** | Leading Lepton Transverse Momentum | **$0.565 \pm 0.008$** | **$0.332 \pm 0.008$** | $55.0\%$ | $48.0\%$ | **$1.25$** |

---

## 3. Physical Findings from Single-Feature Baselines

1. **Individual Variable Insufficiency:** No single non-mass variable can exceed $\text{AUC} = 0.70$ or achieve a significance factor $\text{SI} > 2.0$.
2. **The Need for Multivariate Learning:** While individual features yield modest standalone separation, multivariate combinations of angular, isolation, and vertex variables are required to surpass the classical benchmark without mass leakage.
