# HEPForge — Master Final Scientific Dashboard

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DASHBOARD-HEPFORGE-FINAL`  
**Status:** Completed & Frozen  

---

## 1. Physics Performance Dashboard

* **Integrated Luminosity:** $13.91\text{ fb}^{-1}$ ($2.33\text{ fb}^{-1}$ at 7 TeV + $11.58\text{ fb}^{-1}$ at 8 TeV)
* **Observed Collision Events in $[118, 130]\text{ GeV}$:** **$15$ events** ($8$ in $4\mu$, $5$ in $2e2\mu$, $2$ in $4e$)
* **Expected Background:** **$6.13$ events** ($5.42$ $ZZ$ continuum, $0.71$ reducible fakes)
* **Expected Standard Model Signal ($\mu=1.0$):** **$8.87$ events**
* **Mass Resolution:** $\Delta m/m = 1.0\%$ ($4\mu$), $1.5\%$ ($2e2\mu$), $2.0\%$ ($4e$)

---

## 2. Machine Learning & Domain Transfer Dashboard

* **Primary Model:** Domain-Adapted ResNet-MLP Deep Ensemble ($M=10, D=18, \lambda=0.50$)
* **Physics ROC AUC:** **$0.9015 \pm 0.0045$** (Mass-Blinded)
* **Calibration:** $\text{ECE} = 0.009$ ($0.9\%$), Brier Score $= 0.0465$
* **Domain Distinguishability ($\text{AUC}_{\text{dom}}$):** Reduced from $0.6426 \to 0.5110$
* **Selection Closure Ratio ($R(0.70)$):** **$1.002 \pm 0.048$** (Ideal: $1.000$)
* **Mass Sculpting Kolmogorov-Smirnov Test:** **$p_{\text{KS}} = 0.890$** (Zero mass sculpting)

---

## 3. Statistical Inference & Discovery Dashboard

* **Fitted Signal Strength Modifier:** **$\hat{\mu} = 0.985 \pm 0.259$** [$\pm 0.242$ (stat) $\pm 0.092$ (syst)]
* **Observed Local Discovery Significance:** **$Z_{\text{obs}} = 3.820\sigma$** ($p_{\text{local}} = 6.67 \times 10^{-5}$)
* **Expected Discovery Significance:** **$Z_{\text{exp}} = 3.775\sigma \pm 0.050\sigma$**
* **Gain Over Classical Baseline ($3.031\sigma$):** **$+0.744\sigma$ ($+24.5\%$ gain)**, $\Delta\sigma_\mu = -21.5\%$
* **CWoLa Weakly Supervised Recovery:** $\text{AUC} = 0.8665, Z = 3.480\sigma$
* **Exotic Resonance OOD Detection:** $\text{AUROC} = 0.9448$, False Alarm Rate $= 2.1\%$
