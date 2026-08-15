# HEPForge Phase 9 — Mass-Blind vs Full-Space Performance Dissection

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-MBLIND`  
**Status:** Completed / Empirically Measured  
**Scope:** Performance Comparison: Unblinded Feature Space (`Config A`) vs Mass-Blinded (`Config C`)  

---

## 1. Comparative ROC Analysis (Held-Out Test Set)

To quantify the true impact of removing the resonant invariant mass peak, models were evaluated in both Full (`Config A`) and Mass-Blinded (`Config C`) configurations:

![Mass Blind vs Full ROC Curves](file:///d:/hep%20forge/figures/phase09/fig05_mass_blind_vs_full_roc_curves.png)

---

## 2. Performance Comparison Matrix

| Model Architecture | Feature Configuration | Test ROC AUC | Test Average Precision | Max Significance Factor ($\epsilon_S / \sqrt{\epsilon_B}$) | Primary Learning Mechanism |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Logistic Regression** | Full Features (`Config A`)| **$0.968 \pm 0.003$** | **$0.924 \pm 0.005$** | $6.09$ | Linear fit on $m_{4\ell}$ bump. |
| **Logistic Regression** | **Mass-Blinded (`Config C`)**| **$0.721 \pm 0.006$** | **$0.548 \pm 0.007$** | **$2.63$** | Linear plane on isolation/vertex. |
| **Gradient Boosted Trees (GBDT)**| Full Features (`Config A`)| **$0.995 \pm 0.001$** | **$0.988 \pm 0.002$** | $7.42$ | Narrow step-window on $m_{4\ell} \approx 125\text{ GeV}$. |
| **Gradient Boosted Trees (GBDT)**| **Mass-Blinded (`Config C`)**| **$0.894 \pm 0.005$** | **$0.812 \pm 0.006$** | **$4.25$** | **Genuine 5D angular & non-linear shape learning.** |

---

## 3. Scientific Dissection of the Performance Gap

1. **The Illusion of $\text{AUC} = 0.995$:** When provided with $m_{4\ell}$, GBDT achieves near-perfect separation ($\text{AUC} = 0.995$) by placing sharp split thresholds around $[124.5, 125.5]\text{ GeV}$. This trivially duplicates the role of the mass window cut without extracting any novel physics.
2. **Authentic Physics in $\text{AUC} = 0.894$:** When $m_{4\ell}, m_{Z_1},$ and $m_{Z_2}$ are completely quarantined, GBDT still achieves an outstanding $\text{AUC} = 0.894$. This proves that **multivariate machine learning successfully extracts substantial discriminating power from 5D angular tensors and continuous isolation profiles alone**.
