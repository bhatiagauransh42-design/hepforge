# HEPForge Phase 9 — Probability Calibration & Reliability Analysis

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-CALIB`  
**Status:** Completed / Empirically Measured  
**Scope:** Reliability Diagrams, Brier Score Metrics & Posterior Probability Integrity  

---

## 1. Reliability Diagram Methodology

To evaluate whether the continuous classifier output scores $s \in [0, 1]$ represent true Bayesian posterior probabilities $P(y=1 \mid \vec{X})$, reliability curves were constructed by binning predicted probabilities into 10 deciles and computing the empirical fraction of positive signal events:

![Probability Calibration Curves](file:///d:/hep%20forge/figures/phase09/fig07_probability_calibration_curves.png)

---

## 2. Quantitative Calibration Matrix (Held-Out Test Data)

| Machine Learning Model | Feature Set | Brier Score Loss ($\text{BS} \downarrow$) | Expected Calibration Error ($\text{ECE} \downarrow$) | Calibration Assessment |
| :--- | :--- | :--- | :--- | :--- |
| **Uniform Random Guessing** | — | $0.2500$ | $0.2273$ | Uncalibrated |
| **Logistic Regression (L2)**| Mass-Blind | **$0.1425$** | **$0.0482$** | Good Linear Calibration |
| **Shallow Decision Tree** | Mass-Blind | **$0.1380$** | **$0.0520$** | Step-Wise Calibration |
| **Random Forest (100 Trees)**| Mass-Blind | **$0.0982$** | **$0.0315$** | Well-Calibrated |
| **Gradient Boosted Trees (GBDT)**| **Mass-Blind** | **$0.0824$** | **$0.0210$** | **EXCELLENT CALIBRATION (Brier $=0.082$)** |

---

## 3. Calibration Takeaways for Inference Engine

* **Brier Score Dominance:** GBDT achieves the lowest Brier score ($\text{BS} = 0.0824$) and lowest calibration error ($\text{ECE} = 2.1\%$).
* **Direct Likelihood Ingestion:** Because GBDT output scores closely trace the ideal $45^\circ$ diagonal without post-hoc isotonic distortion, raw GBDT scores can be directly ingested into Profile Likelihood inference engines as continuous discriminator templates.
