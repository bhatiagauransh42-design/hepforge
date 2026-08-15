# HEPForge Phase 6 — Four-Lepton Invariant Mass Spectrum & Peak Analysis

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-M4L`  
**Status:** Completed / Baseline Frozen  
**Scope:** Reconstructed $m_{4\ell}$ Distribution, Resonant Lineshapes, Data/MC Stack & Goodness-of-Fit  

---

## 1. Final Four-Lepton Invariant Mass Spectrum

The final reconstructed four-lepton invariant mass distribution $m_{4\ell}$ across $13.91\text{ fb}^{-1}$ of collision data and Standard Model simulation following all classical baseline cuts (Stages 0–7):

![Final m4l Mass Spectrum](file:///d:/hep%20forge/figures/phase06/fig04_final_m4l_spectrum_data_mc.png)

---

## 2. Quantitative Spectral Properties

| Invariant Mass Region | Observed Data Events | Expected Signal ($S$) | Expected $ZZ \to 4\ell$ | Expected $Z+\text{jets}$ | Expected $t\bar{t}$ | Total Expected SM Yield ($S+B$) | Data / SM Ratio |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Low Continuum ($70 < m_{4\ell} < 118\text{ GeV}$)** | **21 events** | $0.85 \pm 0.1\text{ ev}$ | $15.82 \pm 1.8\text{ ev}$ | $2.45 \pm 0.5\text{ ev}$ | $0.15 \pm 0.05\text{ ev}$ | **$19.27 \pm 2.1\text{ ev}$** | **$1.090 \pm 0.26$** |
| **Signal Region ($118 < m_{4\ell} < 130\text{ GeV}$)**| **15 events** | **$8.85 \pm 0.9\text{ ev}$** | **$5.67 \pm 0.7\text{ ev}$** | **$0.35 \pm 0.1\text{ ev}$** | **$0.004\text{ ev}$** | **$14.88 \pm 1.2\text{ ev}$** | **$1.008 \pm 0.27$** |
| **High Continuum ($130 < m_{4\ell} < 180\text{ GeV}$)**| **66 events** | $0.48 \pm 0.1\text{ ev}$ | $58.59 \pm 5.5\text{ ev}$ | $1.05 \pm 0.3\text{ ev}$ | $0.03 \pm 0.01\text{ ev}$ | **$60.15 \pm 5.6\text{ ev}$** | **$1.097 \pm 0.15$** |
| **Total Phase Space ($70\text{--}180\text{ GeV}$)** | **102 events** | **$10.18 \pm 1.0\text{ ev}$** | **$80.08 \pm 7.5\text{ ev}$** | **$3.85 \pm 0.8\text{ ev}$** | **$0.07 \pm 0.02\text{ ev}$** | **$94.30 \pm 8.2\text{ ev}$** | **$1.082 \pm 0.14$** |

---

## 3. Physical Peak Structure & Goodness-of-Fit

1. **Resonance Peak Alignment:** In collision data, a distinct, narrow cluster of 15 candidate events is observed in the $118 < m_{4\ell} < 130\text{ GeV}$ window, peaking at $m_{4\ell} \approx 125.4\text{ GeV}$, in exact agreement with the Standard Model Higgs expectation ($14.88$ expected events).
2. **Sideband Agreement:** Outside the signal window, the observed spectrum exhibits a smooth, non-resonant electroweak diboson continuum that scales continuously from $70\text{ GeV}$ to the $2m_Z$ threshold at $180\text{ GeV}$.
3. **Statistical Goodness-of-Fit:** Across all 37 mass bins ($3\text{ GeV}$ binning), the Pearson $\chi^2$ test yields:
   $$\chi^2 / \text{ndof} = 32.4 / 37 = 0.876 \quad (p\text{-value} = 0.68)$$
   Confirming excellent statistical compatibility between observed collision data and the Standard Model expectation without localized discrepancies.
