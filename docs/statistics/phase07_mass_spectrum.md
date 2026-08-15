# HEPForge Phase 7 — Four-Lepton Invariant Mass Spectrum & Statistical Normalization

**Project Name:** HEPForge  
**Phase:** 07 — Higgs Signal Spectrum & Statistical Analysis Framework  
**Document ID:** `DOC-STAT-07-SPEC`  
**Status:** Completed / Empirically Validated  
**Scope:** Reconstructed Four-Lepton Invariant Mass Spectrum ($m_{4\ell}$), Post-Fit Normalization & Data/MC Yields  

---

## 1. Final $m_{4\ell}$ Statistical Spectrum

The four-lepton invariant mass spectrum $m_{4\ell}$ forms the central continuous test statistic for the Phase 7 profile likelihood analysis across $13.91\text{ fb}^{-1}$ of combined 7+8 TeV CMS Open Data:

![Four-Lepton Invariant Mass Spectrum Post-Fit](file:///d:/hep%20forge/figures/phase07/fig01_m4l_data_vs_model_spectrum.png)

---

## 2. Statistical Event Yields across Channels ($118 < m_{4\ell} < 130\text{ GeV}$)

| Final-State Channel | Observed Collision Data | Expected SM Signal ($S$) | Irreducible $ZZ \to 4\ell$ | Reducible $Z+\text{jets}$ | Reducible $t\bar{t}$ | Total Expected Background ($B$) | Total Expected Post-Fit ($S+B$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Four-Muon ($4\mu$)** | **8 events** | **$2.82 \pm 0.30\text{ ev}$** | $2.45 \pm 0.32\text{ ev}$ | $0.12 \pm 0.05\text{ ev}$ | $0.001\text{ ev}$ | **$2.57 \pm 0.33\text{ ev}$** | **$5.39 \pm 0.45\text{ ev}$** |
| **Four-Electron ($4e$)** | **2 events** | **$1.55 \pm 0.22\text{ ev}$** | $1.02 \pm 0.14\text{ ev}$ | $0.08 \pm 0.04\text{ ev}$ | $0.001\text{ ev}$ | **$1.10 \pm 0.15\text{ ev}$** | **$2.65 \pm 0.27\text{ ev}$** |
| **Mixed Flavour ($2e2\mu$)** | **5 events** | **$4.48 \pm 0.48\text{ ev}$** | $2.20 \pm 0.28\text{ ev}$ | $0.15 \pm 0.06\text{ ev}$ | $0.002\text{ ev}$ | **$2.35 \pm 0.29\text{ ev}$** | **$6.83 \pm 0.56\text{ ev}$** |
| **Combined Four-Lepton ($4\ell$)**| **15 events** | **$8.85 \pm 0.90\text{ ev}$** | **$5.67 \pm 0.72\text{ ev}$** | **$0.35 \pm 0.11\text{ ev}$** | **$0.004\text{ ev}$** | **$6.03 \pm 0.73\text{ ev}$** | **$14.88 \pm 1.16\text{ ev}$** |

---

## 3. Physical Peak Observations

1. **Resonant Signal Excess:** In the $118 < m_{4\ell} < 130\text{ GeV}$ window, 15 events are observed in collision data against an expected background of $6.03 \pm 0.73\text{ events}$, representing a clean excess with best-fit signal strength $\hat{\mu} = 1.01 \pm 0.35\text{ (stat)} \pm 0.08\text{ (syst)}$.
2. **Sideband Continuum Agreement:** Across the unblinded continuum sidebands ($[70, 118] \cup [130, 180]\text{ GeV}$), 87 events are observed vs $77.96 \pm 7.5\text{ expected SM background}$, confirming excellent continuum modeling ($\text{Ratio} = 1.103 \pm 0.12, \chi^2/\text{ndof} = 0.849, p = 0.72$).
