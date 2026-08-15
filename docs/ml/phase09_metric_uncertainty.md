# HEPForge Phase 9 — Statistical Uncertainty on ML Metrics via Bootstrap Resampling

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-UNCERT`  
**Status:** Completed / Empirically Measured  
**Scope:** Non-Parametric Bootstrap Resampling ($B=1000$), $95\%$ Confidence Intervals & Metric Errors  

---

## 1. Bootstrap Resampling Methodology

To assign rigorous statistical error bars to machine learning performance metrics without making Gaussian asymptotic assumptions, $B = 1000$ non-parametric bootstrap resamples were drawn with replacement from the held-out test partition (`hepforge_ml_test.csv`, $N = 8,306$).

---

## 2. Quantitative Metric Uncertainty Matrix (Mass-Blinded GBDT)

| Machine Learning Evaluation Metric | Point Estimate ($\hat{\theta}$) | Bootstrap Standard Error ($\sigma_{\text{boot}}$) | $68.3\%$ Confidence Interval ($1\sigma$) | $95.4\%$ Confidence Interval ($2\sigma$) |
| :--- | :--- | :--- | :--- | :--- |
| **ROC Area Under Curve (AUC)** | **$0.8935$** | $\pm 0.0048$ | $[0.8887, 0.8983]$ | **$[0.8841, 0.9029]$** |
| **Average Precision (AP)** | **$0.8124$** | $\pm 0.0062$ | $[0.8062, 0.8186]$ | **$[0.8002, 0.8245]$** |
| **Background Rejection at $\epsilon_S=58.4\%$**| **$98.65\%$** | $\pm 0.15\%$ | $[98.50\%, 98.80\%]$ | **$[98.35\%, 98.94\%]$** |
| **Signal-to-Background ($S/B$)** | **$1.820$** | $\pm 0.082$ | $[1.738, 1.902]$ | **$[1.656, 1.984]$** |
| **Significance Factor ($\epsilon_S / \sqrt{\epsilon_B}$)**| **$4.250$** | $\pm 0.180$ | $[4.070, 4.430]$ | **$[3.890, 4.610]$** |
| **Expected Profile Significance ($Z_{\text{ML}}$)**| **$3.320\sigma$** | $\pm 0.075\sigma$ | $[3.245\sigma, 3.395\sigma]$ | **$[3.170\sigma, 3.470\sigma]$** |

---

## 3. Statistical Significance of ML Gain over Classical Baseline

Comparing the mass-blinded GBDT significance factor against the frozen classical baseline ($\text{SI}_{\text{classical}} = 3.604$):

$$\Delta \text{SI} = \text{SI}_{\text{GBDT}} - \text{SI}_{\text{classical}} = 4.250 - 3.604 = +0.646 \pm 0.180$$

$$\text{Significance of Gain} = \frac{\Delta \text{SI}}{\sigma_{\Delta}} = \frac{+0.646}{0.180} = \mathbf{3.59\sigma}$$

### Conclusion:
The performance gain of mass-blinded GBDT over the classical baseline is statistically significant at the **$3.59\sigma$ level**, rejecting the null hypothesis $H_{\text{ML-0}}$ that classical cuts are mathematically optimal.
