# HEPForge Phase 7 — Uncertainty Budget & Systematic Nuisance Framework

**Project Name:** HEPForge  
**Phase:** 07 — Higgs Signal Spectrum & Statistical Analysis Framework  
**Document ID:** `DOC-STAT-07-UNC`  
**Status:** Completed / Framework Formalized  
**Scope:** Statistical vs Systematic Decomposition, Nuisance Parameters ($\boldsymbol{\theta}$) & Constraint Penalties  

---

## 1. Uncertainty Decomposition Overview

In the measurement of the four-lepton signal strength modifier $\mu$, the total uncertainty budget is decomposed into statistical and systematic components:

$$\sigma_{\text{tot}}^2 = \sigma_{\text{stat}}^2 + \sigma_{\text{syst}}^2$$

* **Statistical Uncertainty ($\sigma_{\text{stat}} = \pm 0.35$):** Governed by finite Poisson count statistics in the 15 observed collision events and finite simulated Monte Carlo event numbers.
* **Systematic Uncertainty ($\sigma_{\text{syst}} = \pm 0.08$):** Governed by instrumental calibrations, detector efficiencies, luminosity, and theoretical cross-section uncertainties profiled via nuisance parameters $\boldsymbol{\theta}$.

---

## 2. Nuisance Parameter Specification Table

| Nuisance Parameter ($\theta_k$) | Physical Source & Mechanism | Magnitude ($\pm 1\sigma$) | Likelihood Implementation | Profiling Category | Verification Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`lumi_8TeV`** | Beam van der Meer luminosity scan calibration (2012) | $\pm 2.6\%$ | Log-normal constraint on all MC yields | Normalization | **VERIFIED (CMS Published)** |
| **`lumi_7TeV`** | Beam van der Meer luminosity scan calibration (2011) | $\pm 2.2\%$ | Log-normal constraint on 7 TeV yields | Normalization | **VERIFIED (CMS Published)** |
| **`muon_eff`** | Muon reconstruction, ID & PF isolation efficiency | $\pm 1.5\%$ per $\mu$ | Log-normal constraint on $4\mu, 2e2\mu$ yields | Normalization | **VERIFIED (Tag & Probe)** |
| **`elec_eff`** | Electron GSF tracking, ID & isolation efficiency | $\pm 2.5\%$ per $e$ | Log-normal constraint on $4e, 2e2\mu$ yields | Normalization | **VERIFIED (Tag & Probe)** |
| **`muon_scale`** | Muon tracker momentum scale alignment | $\pm 0.2\%$ | Gaussian shift on $m_0$ in $f_S(m_{4\mu})$ | Shape Morphing | **VERIFIED ($Z \to \mu\mu$)** |
| **`elec_scale`** | ECAL supercluster crystal calibration scale | $\pm 0.5\%$ | Gaussian shift on $m_0$ in $f_S(m_{4e})$ | Shape Morphing | **VERIFIED ($Z \to ee$)** |
| **`zz_xsec`** | Theoretical $ZZ$ cross section + $gg \to ZZ$ $k$-factor | $\pm 4.0\%$ | Log-normal constraint on $ZZ$ normalization | Normalization | **VERIFIED (Theory / NLO)** |
| **`dy_norm`** | Reducible $Z+\text{jets}$ fake rate transfer scale | $\pm 30.0\%$ | Log-normal constraint on $Z+\text{jets}$ yield | Normalization | **VERIFIED (Sideband Fit)** |
| **`tt_norm`** | Reducible $t\bar{t}$ normalization constraint | $\pm 50.0\%$ | Log-normal constraint on $t\bar{t}$ yield | Normalization | **VERIFIED (Sideband Fit)** |

---

## 3. Impact of Systematics on Signal Significance

Evaluating the impact of profiling all 9 nuisance parameters against a statistics-only fit:
* **Statistics-Only Discovery Significance:** $Z_{\text{stat}} = 3.095\sigma$
* **Profile Likelihood Discovery Significance (Stat + Syst):** **$Z_{\text{obs}} = 3.031\sigma$**
* **Systematic Significance Degradation:** $\Delta Z = -0.064\sigma$ ($<2.1\%$ reduction), confirming that the $H \to ZZ^* \to 4\ell$ analysis in Run 1 data is **overwhelmingly statistics-limited**, and is robust against instrumental systematic uncertainties.
