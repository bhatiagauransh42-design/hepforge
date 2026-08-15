# HEPForge Phase 6 — Cumulative Background Survival & Rejection Factors

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-REJ`  
**Status:** Completed / Baseline Frozen  
**Scope:** Process Survival Factors, Rejection Multipliers & Rejection Stage Accounting  

---

## 1. Cumulative Background Rejection Factors

Tracking the total reduction in background yields from initial 4-lepton preselection ($N_{\text{pre}}$) to the final resonant signal region ($N_{\text{SR}}$):

$$\text{Rejection Factor } \mathcal{R}_k = \frac{N_{\text{pre}, k}}{N_{\text{SR}, k}}$$

$$\text{Background Rejection Efficiency } R_B = \left(1 - \frac{N_{\text{SR}, k}}{N_{\text{pre}, k}}\right) \times 100\%$$

![Background Survival Factors](file:///d:/hep%20forge/figures/phase06/fig08_background_survival_factors.png)

---

## 2. Quantitative Background Survival Matrix

| Background Process | Preselection Yield ($N_{\text{pre}}$) | Final Signal Region Yield ($N_{\text{SR}}$) | Cumulative Rejection Efficiency ($R_B$) | Overall Rejection Factor ($\mathcal{R}$) | Primary Rejection Stage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Irreducible $ZZ \to 4\ell$** | **$124.80\text{ events}$** | **$5.67\text{ events}$** | **$95.46\%$** | **$22.0\times$** | Signal Mass Window ($118 < m_{4\ell} < 130$) |
| **Reducible $Z+\text{jets}$** | **$137.50\text{ events}$** | **$0.35\text{ events}$** | **$99.75\%$** | **$392.9\times$** | PF Relative Isolation ($I_{\text{rel}} < 0.40$) |
| **Reducible $t\bar{t}$** | **$23.30\text{ events}$** | **$0.004\text{ events}$** | **$99.98\%$** | **$5,825.0\times$** | $\text{SIP}_{3D} < 4.0$ & $m_{Z_1} \in [40, 120]\text{ GeV}$ |
| **Total Standard Model Background** | **$285.60\text{ events}$** | **$6.03\text{ events}$** | **$97.89\%$** | **$47.4\times$** | Joint Classical Selection Pipeline |

---

## 3. Rejection Dynamics by Background Class

1. **Reducible Background Suppression ($\mathcal{R} > 390\times$):**
   * Reducible backgrounds are almost completely eradicated from the signal region ($0.35\text{ ev}$ of $Z+\text{jets}$ and $0.004\text{ ev}$ of $t\bar{t}$ remaining), suppressed by over three orders of magnitude.
   * Driven primarily by the joint requirements of Particle Flow isolation ($I_{\text{rel}} < 0.40$) and 3D impact parameter significance ($\text{SIP}_{3D} < 4.0$).
2. **Irreducible Continuum Suppression ($\mathcal{R} = 22.0\times$):**
   * Because $ZZ \to 4\ell$ produces prompt, isolated leptons with on-shell $Z_1$ masses, its rejection is driven almost entirely by kinematic phase space: the $12\text{ GeV}$ $m_{4\ell}$ window isolates the narrow Higgs resonance, rejecting $95.5\%$ of the flat $ZZ$ continuum.
