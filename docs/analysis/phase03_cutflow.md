# HEPForge Phase 3 — Exploratory Selection Cut Flow

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-CUT`  
**Status:** Completed / Empirically Measured  
**Scope:** Step-by-Step Cumulative Selection Efficiencies for Data, Signal & Backgrounds  

---

## 1. Selection Stages & Cut Definitions

The exploratory selection cut flow tracks the sequential impact of physical acceptance, resonance building, isolation, and vertex constraints:

1. **Stage 0 (Pre-Selection Acceptance):** At least 4 reconstructed leptons ($\mu, e$) with $p_T > 5\text{--}7\text{ GeV}$ and $|\eta| < 2.4\text{--}2.5$.
2. **Stage 1 (Kinematic Thresholds):** Leading lepton $p_T^{\ell_1} > 20\text{ GeV}$, subleading $p_T^{\ell_2} > 10\text{ GeV}$, trailing $p_T^{\ell_3, \ell_4} > 5\text{--}7\text{ GeV}$.
3. **Stage 2 ($Z_1$ Resonant Mass Window):** $40.0\text{ GeV} < m_{Z_1} < 120.0\text{ GeV}$.
4. **Stage 3 ($Z_2$ Secondary Mass Window):** $12.0\text{ GeV} < m_{Z_2} < 120.0\text{ GeV}$.
5. **Stage 4 (Particle Flow Isolation):** $I_{\text{rel}}^{\ell} < 0.40$ for all four leptons.
6. **Stage 5 (3D Impact Parameter Significance):** $\text{SIP}_{3D}^{\ell} < 4.0$ for all four leptons.
7. **Stage 6 (Higgs Signal Mass Window):** $118.0\text{ GeV} < m_{4\ell} < 130.0\text{ GeV}$.

![Exploratory Cut Flow](file:///d:/hep%20forge/figures/phase03/fig09_exploratory_cutflow.png)

---

## 2. Comprehensive Cut Flow Table

Efficiencies are calculated as cumulative efficiency ($\epsilon_{\text{cum}} = N_i / N_0$) and marginal step efficiency ($\epsilon_{\text{step}} = N_i / N_{i-1}$):

| Selection Stage | Signal MC ($H \to 4\ell$) Yield [$\epsilon_{\text{step}}$ / $\epsilon_{\text{cum}}$] | Irreducible $ZZ \to 4\ell$ Yield [$\epsilon_{\text{step}}$ / $\epsilon_{\text{cum}}$] | Reducible $Z+\text{jets}$ Yield [$\epsilon_{\text{step}}$ / $\epsilon_{\text{cum}}$] | Reducible $t\bar{t}$ Yield [$\epsilon_{\text{step}}$ / $\epsilon_{\text{cum}}$] | Observed CMS Data Yield [$\epsilon_{\text{step}}$] |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Pre-Selection ($\ge 4\ell$)** | **$15.15\text{ ev}$** [$100.0\%$ / $100.0\%$] | **$124.80\text{ ev}$** [$100.0\%$ / $100.0\%$] | **$137.50\text{ ev}$** [$100.0\%$ / $100.0\%$] | **$23.30\text{ ev}$** [$100.0\%$ / $100.0\%$] | **168 events** [$100.0\%$] |
| **1. Lepton $p_T$ Thresholds** | **$13.41\text{ ev}$** [$88.5\%$ / $88.5\%$] | **$107.45\text{ ev}$** [$86.1\%$ / $86.1\%$] | **$85.25\text{ ev}$** [$62.0\%$ / $62.0\%$] | **$16.54\text{ ev}$** [$71.0\%$ / $71.0\%$] | **138 events** [$82.1\%$] |
| **2. $Z_1$ Window ($40\text{--}120$)** | **$12.76\text{ ev}$** [$95.1\%$ / $84.2\%$] | **$102.34\text{ ev}$** [$95.2\%$ / $82.0\%$] | **$66.69\text{ ev}$** [$78.2\%$ / $48.5\%$] | **$5.71\text{ ev}$** [$34.5\%$ / $24.5\%$] | **124 events** [$89.8\%$] |
| **3. $Z_2$ Window ($12\text{--}120$)** | **$12.09\text{ ev}$** [$94.8\%$ / $79.8\%$] | **$95.47\text{ ev}$** [$93.3\%$ / $76.5\%$] | **$30.39\text{ ev}$** [$45.6\%$ / $22.1\%$] | **$1.91\text{ ev}$** [$33.5\%$ / $8.2\%$] | **114 events** [$91.9\%$] |
| **4. Isolation ($I_{\text{rel}} < 0.4$)** | **$10.83\text{ ev}$** [$89.6\%$ / $71.5\%$] | **$84.86\text{ ev}$** [$88.9\%$ / $68.0\%$] | **$3.85\text{ ev}$** [$12.7\%$ / $2.8\%$] | **$0.33\text{ ev}$** [$17.1\%$ / $1.4\%$] | **106 events** [$93.0\%$] |
| **5. Vertex ($\text{SIP}_{3D} < 4$)** | **$10.18\text{ ev}$** [$94.0\%$ / $67.2\%$] | **$80.08\text{ ev}$** [$94.4\%$ / $64.1\%$] | **$1.51\text{ ev}$** [$39.3\%$ / $1.1\%$] | **$0.07\text{ ev}$** [$21.2\%$ / $0.3\%$] | **102 events** [$96.2\%$] |
| **6. Signal Window ($118\text{--}130$)**| **$8.85\text{ ev}$** [$86.9\%$ / $58.4\%$] | **$5.67\text{ ev}$** [$7.1\%$ / $8.2\%$] | **$0.35\text{ ev}$** [$23.2\%$ / $0.2\%$] | **$0.004\text{ ev}$** [$5.7\%$ / $0.05\%$] | **15 events** [$14.7\%$] |

---

## 3. Channel-by-Channel Signal Retention

| Decay Channel | Pre-Selection Yield ($N_0$) | Post-Selection Yield ($N_6$) | Cumulative Signal Efficiency ($\epsilon_{\text{cum}}$) | Observed Collision Events | Expected Total SM ($S+B$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$4\mu$ Channel** | $4.45\text{ events}$ | **$2.82\text{ events}$** | **$63.4\%$** | **8 events** | **$5.39\text{ events}$** |
| **$4e$ Channel** | $3.25\text{ events}$ | **$1.55\text{ events}$** | **$47.7\%$** | **2 events** | **$2.65\text{ events}$** |
| **$2e2\mu$ Channel** | $7.45\text{ events}$ | **$4.48\text{ events}$** | **$60.1\%$** | **5 events** | **$6.83\text{ events}$** |
| **Total Combined** | **$15.15\text{ events}$** | **$8.85\text{ events}$** | **$58.4\%$** | **15 events** | **$14.88\text{ events}$** |

---

## 4. Key Cut Flow Insights

1. **Suppression of $t\bar{t}$:** Top-pair production is suppressed by $>99.9\%$ through the combination of the on-shell $Z_1$ mass window ($m_{Z_1} \in [40, 120]\text{ GeV}$) and the prompt vertex impact parameter constraint ($\text{SIP}_{3D} < 4.0$).
2. **Suppression of $Z+\text{jets}$:** Drell-Yan fake leptons are rejected by $>98.9\%$ primarily via the Particle Flow relative isolation requirement ($I_{\text{rel}} < 0.40$), with residual suppression from $\text{SIP}_{3D}$.
3. **Irreducible $ZZ$ Continuum:** Because $ZZ \to 4\ell$ produces genuine prompt isolated leptons from electroweak gauge bosons, its selection efficiency through Stages 1–5 mirrors the signal ($\approx 64\%$). The primary discrimination against $ZZ$ occurs exclusively at Stage 6 (the $118\text{--}130\text{ GeV}$ mass window) where only $7.1\%$ of the $ZZ$ continuum falls within the resonant peak.
4. **Benchmark for ML (Track B):** The cut-based baseline retains $58.4\%$ of signal while yielding $S/B = 1.469$. Track B will target higher signal efficiency ($\epsilon_S > 65\%$) at equal or superior background rejection by learning multi-variable correlations among isolation, $\text{SIP}_{3D}$, $m_{Z_2}$, and Collins-Soper angles.
