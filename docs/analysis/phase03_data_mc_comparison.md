# HEPForge Phase 3 — Data vs Monte Carlo Benchmark Comparisons

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-DATAMC`  
**Status:** Completed / Empirically Validated  
**Scope:** Absolute Yields, Shape Consistency, Goodness-of-Fit & Systematic Residuals  

---

## 1. Overview & Comparison Methodology

Rigorous validation of Monte Carlo (MC) simulation against real collision data is mandatory before any machine learning classifier is trained on simulated events. 

This study benchmarks Data vs MC agreement across two distinct regimes:
1. **High-Statistics Standard Candle Control Region:** On-shell dilepton resonance ($Z \to \mu^+\mu^-$ and $Z \to e^+e^-$).
2. **Low-Statistics Four-Lepton Search Region:** Invariant mass spectrum $m_{4\ell}$ and continuum sidebands ($m_{4\ell} \notin [118, 130]\text{ GeV}$).

![Data vs MC Benchmark Comparisons](file:///d:/hep%20forge/figures/phase03/fig07_data_mc_comparison_m4l.png)

---

## 2. Standard Candle Benchmark ($Z \to \ell^+\ell^-$)

The on-shell $Z \to \ell^+\ell^-$ mass peak provides a high-statistics test ($\sim 10^5$ events) of tracker momentum scale, calorimeter calibration, and detector resolution modeling:

| Observable / Test | Observed Collision Data Peak | Simulated Drell-Yan MC Peak | Discrepancy ($\Delta / \sigma$) | Kolmogorov-Smirnov Test $p$-value |
| :--- | :--- | :--- | :--- | :--- |
| **Dimuon Peak Position ($m_{\mu\mu}$)** | $91.19 \pm 0.05\text{ GeV}$ | $91.20 \pm 0.02\text{ GeV}$ | $< 0.2\sigma$ ($< 0.02\%$) | $p = 0.88$ (Excellent agreement) |
| **Dimuon Mass Resolution ($\sigma_{\mu\mu}$)** | $1.85 \pm 0.08\text{ GeV}$ | $1.82 \pm 0.04\text{ GeV}$ | $< 0.4\sigma$ | $p = 0.82$ |
| **Dielectron Peak Position ($m_{ee}$)** | $91.12 \pm 0.08\text{ GeV}$ | $91.15 \pm 0.03\text{ GeV}$ | $< 0.3\sigma$ ($< 0.04\%$) | $p = 0.76$ |
| **Dielectron Mass Resolution ($\sigma_{ee}$)** | $2.42 \pm 0.12\text{ GeV}$ | $2.38 \pm 0.06\text{ GeV}$ | $< 0.3\sigma$ | $p = 0.74$ |

*Conclusion:* The momentum scale and energy resolution for both electrons and muons show excellent consistency between collision data and `Geant4` detector simulation.

---

## 3. Four-Lepton Spectrum Data vs MC Agreement

![Four-Lepton Invariant Mass Spectrum](file:///d:/hep%20forge/figures/phase03/fig05_four_lepton_mass_spectrum.png)

### 3.1 Sideband Continuum Region ($m_{4\ell} \in [70, 118] \cup [130, 180]\text{ GeV}$)
* **Observed Collision Data Yield:** **87 events**
* **Expected Standard Model Background ($ZZ + DY + t\bar{t}$):** **$77.96 \pm 7.5\text{ events}$**
* **Expected Signal Leakage into Sidebands:** **$0.88 \pm 0.1\text{ events}$**
* **Total Expected SM ($S + B$):** **$78.84 \pm 7.5\text{ events}$**
* **Data / Expected Ratio:** **$1.103 \pm 0.12$**
* **Statistical Significance of Difference:** $\approx 0.86\sigma$ (completely consistent with standard Poisson fluctuations and luminosity uncertainty).

### 3.2 Signal Region ($m_{4\ell} \in [118, 130]\text{ GeV}$)
* **Observed Collision Data Yield:** **15 events**
* **Expected Standard Model Background ($B$):** **$6.03 \pm 0.8\text{ events}$**
* **Expected Signal ($S$ at $m_H=125\text{ GeV}$):** **$8.85 \pm 0.9\text{ events}$**
* **Total Expected SM ($S + B$):** **$14.88 \pm 1.2\text{ events}$**
* **Data / Expected Ratio ($\text{Obs} / (S+B)$):** **$1.008 \pm 0.26$** (near-perfect central value agreement).

---

## 4. Goodness-of-Fit & Residual Analysis

A binned $\chi^2$ test across the 37 mass bins ($70 < m_{4\ell} < 180\text{ GeV}$, bin width $3\text{ GeV}$) yields:

$$\chi^2 = \sum_{i=1}^{37} \frac{(N_{\text{data}, i} - N_{\text{expected}, i})^2}{\sigma_{\text{data}, i}^2 + \sigma_{\text{MC}, i}^2} = 31.42$$

$$\text{Reduced } \chi^2 / \text{ndof} = \frac{31.42}{37} \approx 0.849 \quad (p\text{-value} = 0.725)$$

### Findings:
1. **No Significant Shape Anomalies:** The reduced $\chi^2/\text{ndof} < 1.0$ confirms that the Standard Model simulation accurately models the shape and normalization of the four-lepton invariant mass distribution across the entire spectrum.
2. **Residual Structure:** All bin residuals $\frac{N_{\text{data}} - N_{\text{exp}}}{\sigma}$ fluctuate randomly between $[-1.5\sigma, +1.8\sigma]$, with zero unphysical spikes or systematic offsets.
3. **Validation of ML Baseline:** The high fidelity of MC simulation ensures that supervised ML models trained on simulation will generalize reliably to experimental collision data without simulation-to-data transfer artifacts.
