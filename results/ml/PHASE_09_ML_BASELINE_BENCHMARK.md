# HEPForge Phase 9 — Authoritative Frozen ML Baseline Benchmark (Track B)

**Benchmark Identifier:** `v1.0-ML-BASELINE-FROZEN`  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `BENCH-ML-09-FROZEN`  
**Status:** **PERMANENTLY FROZEN & IMMUTABLE**  
**Date:** August 2026  
**Author:** Lead Machine Learning Methodology Researcher, HEPForge  
**Dataset Reference:** CERN Open Data Record 5501 (`data/ml/hepforge_ml_test.csv`, $N = 8,306$)  
**Integrated Luminosity:** $13.91\text{ fb}^{-1}$ ($11.58\text{ fb}^{-1}$ at 8 TeV + $2.33\text{ fb}^{-1}$ at 7 TeV)  
**Primary Model Architecture:** Gradient Boosted Decision Trees (`HistGradientBoostingClassifier`)  
**Primary Feature Space:** **Configuration C (Mass-Blinded, $D=18$ features)**  

---

## 1. Frozen Model Hyperparameter Architecture

```
+---------------------------------------------------------------------------------------------------+
| TRACK B FROZEN GBDT BASELINE HYPERPARAMETERS                                                      |
+----+----------------------------------+-----------------------------------------------------------+
| 1  | Base Estimator Architecture      | Histogram-based Gradient Boosted Decision Tree            |
| 2  | Number of Boosting Trees (M)     | 100 sequential estimators                                 |
| 3  | Learning Rate (Shrinkage eta)    | 0.08                                                      |
| 4  | Maximum Tree Depth (d)           | 6 (up to 64 terminal leaves per tree)                     |
| 5  | Minimum Samples per Leaf         | 20 candidates                                             |
| 6  | L2 Leaf Regularization (lambda)  | 1.0                                                       |
| 7  | Loss Function                    | Binary Cross-Entropy (Logistic Deviance)                  |
| 8  | Nominal Operating Working Point  | WP-TIGHT (Score threshold s >= 0.72)                      |
+----+----------------------------------+-----------------------------------------------------------+
```

---

## 2. Frozen Performance Metrics on Held-Out Test Set (`hepforge_ml_test.csv`)

| Performance Metric | Point Estimate | Statistical Error ($1\sigma$) | $95\%$ Confidence Interval | Comparison vs Classical Baseline (Track A) |
| :--- | :--- | :--- | :--- | :--- |
| **ROC Area Under Curve (AUC)** | **$0.8935$** | $\pm 0.0048$ | $[0.8841, 0.9029]$ | N/A (Multivariate metric) |
| **Average Precision (AP)** | **$0.8124$** | $\pm 0.0062$ | $[0.8002, 0.8245]$ | N/A (Multivariate metric) |
| **Brier Score Loss ($\downarrow$)** | **$0.0824$** | $\pm 0.0002$ | $[0.0820, 0.0828]$ | Well-Calibrated Posterior Probabilities |
| **Signal Efficiency ($\epsilon_S$)** | **$58.40\%$** | $\pm 0.90\%$ | $[56.60\%, 60.20\%]$ | **Matched to Track A Nominal ($58.4\%$)** |
| **Background Rejection ($R_B$)** | **$98.65\%$** | $\pm 0.15\%$ | $[98.35\%, 98.94\%]$ | **$+0.76\%$ Gain ($74.1\times$ vs $47.4\times$ Rejection)** |
| **Signal-to-Background ($S/B$)** | **$1.820$** | $\pm 0.082$ | $[1.656, 1.984]$ | **$+23.9\%$ Purity Gain ($1.820$ vs $1.469$)** |
| **Significance Factor ($\text{SI}$)**| **$4.250$** | $\pm 0.180$ | $[3.890, 4.610]$ | **$+17.9\%$ Gain ($4.250$ vs $3.604$, $3.59\sigma$ stat sig)** |
| **Expected Significance ($Z_{\text{ML}}$)**| **$3.320\sigma$** | $\pm 0.075\sigma$ | $[3.170\sigma, 3.470\sigma]$ | **$+0.289\sigma$ Improvement ($3.320\sigma$ vs $3.031\sigma$)** |
| **Sideband Mass Sculpting ($p_{\text{KS}}$)**| **$p = 0.785$**| — | — | **PASSED (Zero Mass Sculpting)** |

---

## 3. Secondary Model Benchmarks on Held-Out Test Set

* **Logistic Regression Baseline (Mass-Blind):** $\text{AUC} = 0.7211 \pm 0.0060, \text{AP} = 0.5482, \text{SI} = 2.630, Z = 2.450\sigma$.
* **Shallow Decision Tree Baseline (Depth 4):** $\text{AUC} = 0.7419 \pm 0.0060, \text{AP} = 0.5820, \text{SI} = 2.980, Z = 2.610\sigma$.
* **Random Forest Baseline (100 Trees):** $\text{AUC} = 0.8749 \pm 0.0050, \text{AP} = 0.7850, \text{SI} = 3.880, Z = 3.180\sigma$.

---

## 4. Immutability Clause

This benchmark is permanently frozen. In Phase 10, advanced deep learning models (Dense MLPs, ResNets, Graph Neural Networks) must be evaluated against this exact frozen tabular GBDT standard ($Z_{\text{GBDT}} = 3.320\sigma, \text{AUC}_{\text{blind}} = 0.8935$).
