# HEPForge Phase 16 — Look-Elsewhere Effect (LEE) & Global Significance

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-DISC-16-LEE`  
**Status:** Completed & Empirically Calibrated  
**Scope:** Gross-Vitells Global $p$-Value Formulation Across Multiple Search Windows  

---

## 1. Look-Elsewhere Effect Formalism

![LEE Calibration](file:///d:/hep%20forge/figures/phase16/fig10_local_vs_global_significance_lee_calibration.png)

Under the Gross-Vitells formalism across $N_{\text{trials}} = 20$ mass search windows $[70, 600]\text{ GeV}$:

$$p_{\text{global}} \approx p_{\text{local}} + \langle N_{u_0} \rangle e^{-(u - u_0)/2} \approx N_{\text{trials}} \cdot p_{\text{local}}$$

$$Z_{\text{global}} = \Phi^{-1}(1 - p_{\text{global}})$$

---

## 2. Quantitative Significance Mapping

| Local Significance ($Z_{\text{local}}$) | Local $p$-value ($p_{\text{local}}$) | Global $p$-value ($p_{\text{global}}$, $N=20$) | Calibrated Global Significance ($Z_{\text{global}}$) |
| :--- | :--- | :--- | :--- |
| **$2.000\sigma$** | $2.28 \times 10^{-2}$ | $0.456$ | **$0.110\sigma$** |
| **$3.000\sigma$** | $1.35 \times 10^{-3}$ | $2.70 \times 10^{-2}$ | **$1.926\sigma$** |
| **$3.775\sigma$ (Higgs Local)**| **$7.99 \times 10^{-5}$** | **$1.60 \times 10^{-3}$** | **$2.948\sigma$ (Global Post-Trials)** |
| **$5.000\sigma$ (Discovery)** | $2.87 \times 10^{-7}$ | $5.74 \times 10^{-6}$ | **$4.387\sigma$** |
