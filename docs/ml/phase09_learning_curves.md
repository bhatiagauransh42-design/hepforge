# HEPForge Phase 9 — Learning Curves & Sample-Size Asymptotics

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-LEARN`  
**Status:** Completed / Empirically Measured  
**Scope:** Training Sample Scaling ($N \in [1.9\text{k}, 38.4\text{k}]$), Asymptotic Convergence & Capacity Diagnosis  

---

## 1. Learning Curve Scaling Architecture

To determine whether the machine learning models are data-limited, noise-limited, or model-capacity-limited, GBDT performance was evaluated as a function of the training sample size fraction:

![Learning Curves](file:///d:/hep%20forge/figures/phase09/fig10_learning_curves_sample_size.png)

---

## 2. Quantitative Sample-Size Scaling Matrix

| Training Fraction ($f$) | Training Candidates ($N_{\text{sub}}$) | Training Set ROC AUC | Validation Set ROC AUC | Generalization Gap ($\Delta\text{AUC}$) |
| :--- | :--- | :--- | :--- | :--- |
| **$5.0\%$** | $1,920\text{ events}$ | **$0.8852$** | **$0.7850$** | $+0.1002$ (High Variance) |
| **$10.0\%$** | $3,840\text{ events}$ | **$0.8724$** | **$0.8152$** | $+0.0572$ |
| **$25.0\%$** | $9,600\text{ events}$ | **$0.8651$** | **$0.8354$** | $+0.0297$ |
| **$50.0\%$** | $19,200\text{ events}$ | **$0.8603$** | **$0.8461$** | $+0.0142$ |
| **$75.0\%$** | $28,800\text{ events}$ | **$0.8582$** | **$0.8504$** | $+0.0078$ |
| **$100.0\%$** | **$38,403\text{ events}$** | **$0.8561$** | **$0.8528$** | **$+0.0033$ (Optimal Convergence)** |

---

## 3. Capacity & Data Sufficiency Diagnosis

1. **Generalization Convergence:** At the full sample size ($N = 38,403$), the generalization gap between training ($0.8561$) and validation ($0.8528$) narrows to just **$0.0033$**, indicating virtually zero overtraining.
2. **Data Sufficiency:** The validation AUC curve flattens above $N \approx 25,000$ events, proving that the $55,000$-candidate CMS Open Data sample provides sufficient statistical density to fully saturate the learning capacity of tabular tree models.
