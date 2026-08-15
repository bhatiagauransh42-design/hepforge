# HEPForge Phase 13 — Parameter of Interest Precision ($\sigma_\mu$)

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-MUPREC`  
**Status:** Completed & Empirically Measured  
**Scope:** Signal Strength Modifier Uncertainty ($\sigma_\mu$), $68.3\%$ and $95.4\%$ Confidence Intervals  

---

## 1. Quantitative Signal Strength Precision Matrix

![Signal Strength Precision](file:///d:/hep%20forge/figures/phase13/fig06_signal_strength_precision_sigma_mu.png)

Expected uncertainties on $\mu = 1.000$ were extracted from the $\Delta\text{NLL} = 0.5$ ($1\sigma$) and $\Delta\text{NLL} = 2.0$ ($2\sigma$) crossings:

| Statistical Strategy | Expected $\sigma_\mu$ ($1\sigma$ Interval) | Expected $2\sigma$ Interval ($95.4\%$ CL) | Relative Uncertainty Reduction ($G_\mu$) |
| :--- | :--- | :--- | :--- |
| **Track A Classical 1D Mass** | **$\pm 0.330$** | $[0.340, 1.660]$ | $1.000$ (Baseline) |
| **ML-Only Likelihood** | **$\pm 0.315$** | $[0.370, 1.630]$ | $1.048$ ($+4.8\%$) |
| **ML-Cut ($s_{\text{ML}} \ge 0.70$)** | **$\pm 0.287$** | $[0.426, 1.574]$ | **$1.150$ ($+15.0\%$)** |
| **ML-Categories (3 Cats)** | **$\pm 0.276$** | $[0.448, 1.552]$ | **$1.196$ ($+19.6\%$)** |
| **Joint 2D $(m_{4\ell}, s_{\text{ML}})$** | **$\pm 0.268$** | **$[0.464, 1.536]$** | **$1.231$ ($+23.1\%$)** |

---

## 2. Conclusions on Parameter Precision

The Joint 2D analysis tightens the $68.3\%$ confidence interval on the Higgs signal strength modifier from $\pm 0.330$ down to **$\pm 0.268$**, delivering an experimental measurement that is **$23.1\%$ more precise** with identical integrated luminosity.
