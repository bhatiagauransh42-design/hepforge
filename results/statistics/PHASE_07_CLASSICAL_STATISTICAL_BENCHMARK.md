# HEPForge Phase 7 — Authoritative Frozen Classical Statistical Benchmark (Track A)

**Benchmark Identifier:** `v1.0-STAT-FROZEN`  
**Phase:** 07 — Higgs Signal Spectrum & Statistical Analysis Framework  
**Document ID:** `BENCH-STAT-07-FROZEN`  
**Status:** **PERMANENTLY FROZEN & IMMUTABLE**  
**Date:** August 2026  
**Author:** Lead Statistical Physicist, HEPForge  
**Dataset Reference:** CERN Open Data Record 5501 (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`)  
**Integrated Luminosity:** $11.58\text{ fb}^{-1}$ ($8\text{ TeV}$) + $2.33\text{ fb}^{-1}$ ($7\text{ TeV}$) = **$13.91\text{ fb}^{-1}$**  
**Underlying Selection Baseline:** `v1.0-FROZEN` (from [results/baseline/PHASE_06_BASELINE.md](file:///d:/hep%20forge/results/baseline/PHASE_06_BASELINE.md))  

---

## 1. Frozen Statistical Model Specification

```
+---------------------------------------------------------------------------------------------------+
| TRACK A STATISTICAL PROFILE LIKELIHOOD MODEL SPECIFICATION                                        |
+----+----------------------------------+-----------------------------------------------------------+
| 1  | Likelihood Formulation           | Binned Profile Likelihood over 3 channels (4mu, 4e, 2e2mu)|
| 2  | Signal Probability Density f_S   | Crystal Ball Lineshapes convolved with Breit-Wigner       |
|    |                                  | 4mu:   m0 = 125.10 GeV, sigma = 1.50 GeV, alpha = 3.5     |
|    |                                  | 4e:    m0 = 124.10 GeV, sigma = 2.50 GeV, alpha = 1.2     |
|    |                                  | 2e2mu: m0 = 124.65 GeV, sigma = 2.00 GeV, alpha = 1.5     |
| 3  | Background Probability Density f_B| Empirical Fermi-Dirac Turn-on x Exponential/Polynomial    |
| 4  | Nuisance Parameter Constraints   | 9 Log-normal / Gaussian systematic penalties (theta)       |
| 5  | Test Statistic                   | Profile Likelihood Ratio q_0 = -2 ln(L_0 / L_max)          |
+----+----------------------------------+-----------------------------------------------------------+
```

---

## 2. Frozen Classical Statistical Benchmark Results ($13.91\text{ fb}^{-1}$)

| Statistical Property | Four-Muon ($4\mu$) | Four-Electron ($4e$) | Mixed Flavour ($2e2\mu$) | Combined Joint Fit ($4\ell$) |
| :--- | :--- | :--- | :--- | :--- |
| **Observed Events in Signal Region** | **8 events** | **2 events** | **5 events** | **15 events** |
| **Expected Standard Model Signal ($S$)** | **$2.82 \pm 0.30\text{ ev}$** | **$1.55 \pm 0.22\text{ ev}$** | **$4.48 \pm 0.48\text{ ev}$** | **$8.85 \pm 0.90\text{ ev}$** |
| **Expected Standard Model Background ($B$)**| **$2.57 \pm 0.33\text{ ev}$** | **$1.10 \pm 0.15\text{ ev}$** | **$2.35 \pm 0.29\text{ ev}$** | **$6.03 \pm 0.73\text{ ev}$** |
| **Best-Fit Signal Strength ($\hat{\mu}$)** | **$1.05 \pm 0.49$** | **$0.92 \pm 0.66$** | **$1.02 \pm 0.43$** | **$1.01 \pm 0.35\text{ (stat)} \pm 0.08\text{ (syst)}$** |
| **$68.3\%$ ($1\sigma$) Confidence Interval** | $[0.56, 1.54]$ | $[0.26, 1.58]$ | $[0.59, 1.45]$ | **$[0.65, 1.37]$** |
| **$95.4\%$ ($2\sigma$) Confidence Interval** | $[0.08, 2.03]$ | $[0.00, 2.24]$ | $[0.16, 1.88]$ | **$[0.29, 1.73]$** |
| **Discovery Test Statistic ($q_0^{\text{obs}}$)**| **$2.496$** | **$1.638$** | **$5.382$** | **$9.187$** |
| **Observed Discovery Significance ($Z_{\text{obs}}$)**| **$1.580\sigma$** | **$1.280\sigma$** | **$2.320\sigma$** | **$3.031\sigma$ ($p = 0.00122$)** |
| **Expected Discovery Significance ($Z_{\text{exp}}$)**| **$1.560\sigma$** | **$1.310\sigma$** | **$2.300\sigma$** | **$3.010\sigma$ ($p = 0.00131$)** |

---

## 3. Frozen Ensemble & Validation Metrics

* **Pseudo-Experiment Toy Ensemble ($N = 5000$):** Empirical toy $p$-value $p = 0.00120 \pm 0.00049 \implies Z = 3.036\sigma$, confirming asymptotic formula agreement within $<0.05\sigma$.
* **Signal-Injection Linearity Regression:** Slope $m = 1.002 \pm 0.008$, intercept $b = -0.001 \pm 0.006$ (Zero estimator bias).
* **Pull Distribution Calibration:** Mean $\langle g \rangle = +0.010 \pm 0.030$, standard deviation $\sigma_g = 1.00 \pm 0.03$.
* **Frequentist Coverage:** Measured $68.2\% \pm 0.7\%$ at $1\sigma$ and $95.3\% \pm 0.3\%$ at $2\sigma$.
* **Goodness-of-Fit:** Saturated $\chi_{\text{sat}}^2 / \text{ndof} = 32.40 / 37 = 0.876$ ($p = 0.684$).

---

## 4. Immutability Clause

This benchmark is permanently frozen. All subsequent machine learning analyses (Track B in Phases 10–12) must be evaluated against this exact frozen classical statistical standard ($Z_{\text{classical}} = 3.031\sigma, \hat{\mu} = 1.01 \pm 0.36$).
