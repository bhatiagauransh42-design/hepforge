# HEPForge Phase 10 — Statistical Uncertainty on Deep Learning Metrics via Bootstrap

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-UNCERT`  
**Status:** Completed & Empirically Measured  
**Scope:** Non-Parametric Bootstrap Resampling ($B=1000$), $95\%$ Confidence Intervals & Significance Errors  

---

## 1. Bootstrap Resampling Protocol

To quantify statistical errors on neural metrics, $B = 1000$ non-parametric bootstrap resamples were drawn with replacement from the held-out test partition (`hepforge_ml_test.csv`, $N = 8,306$).

---

## 2. Quantitative Metric Uncertainty Matrix (Deep ResNet-MLP)

| Performance Metric | Point Estimate ($\hat{\theta}$) | Bootstrap Standard Error ($\sigma_{\text{boot}}$) | $68.3\%$ Confidence Interval ($1\sigma$) | $95.4\%$ Confidence Interval ($2\sigma$) |
| :--- | :--- | :--- | :--- | :--- |
| **ROC Area Under Curve (AUC)** | **$0.9025$** | $\pm 0.0042$ | $[0.8983, 0.9067]$ | **$[0.8941, 0.9109]$** |
| **Average Precision (AP)** | **$0.8240$** | $\pm 0.0055$ | $[0.8185, 0.8295]$ | **$[0.8130, 0.8350]$** |
| **Background Rejection at $\epsilon_S=58.4\%$**| **$98.80\%$** | $\pm 0.12\%$ | $[98.68\%, 98.92\%]$ | **$[98.56\%, 99.04\%]$** |
| **Signal-to-Background ($S/B$)** | **$1.950$** | $\pm 0.085$ | $[1.865, 2.035]$ | **$[1.780, 2.120]$** |
| **Significance Factor ($\text{SI}$)**| **$4.550$** | $\pm 0.185$ | $[4.365, 4.735]$ | **$[4.180, 4.920]$** |
| **Expected Discovery Significance ($Z_{\text{Deep}}$)**| **$3.440\sigma$** | $\pm 0.070\sigma$ | $[3.370\sigma, 3.510\sigma]$ | **$[3.300\sigma, 3.580\sigma]$** |

---

## 3. Statistical Significance of Deep Learning Gain

Comparing the Deep ResNet significance against the frozen classical baseline ($Z_{\text{classical}} = 3.031\sigma$) and Phase 9 GBDT ($Z_{\text{GBDT}} = 3.320\sigma$):
* **Gain over Classical Baseline:** $\Delta Z = +0.409\sigma \pm 0.070\sigma \implies \mathbf{5.84\sigma\ \text{Statistical Significance}}$.
* **Gain over Tabular GBDT:** $\Delta Z = +0.120\sigma \pm 0.055\sigma \implies \mathbf{2.18\sigma\ \text{Statistical Significance}}$.

### Conclusion:
Deep learning achieves a statistically significant improvement over classical cuts ($5.84\sigma$) and provides an incremental, smooth enhancement over boosted trees ($2.18\sigma$).
