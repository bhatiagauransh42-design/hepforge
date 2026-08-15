# HEPForge Phase 5 — Staged Background Composition & Population Transitions

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-BKG-05-COMP`  
**Status:** Completed / Empirically Measured  
**Scope:** Quantitative Staged Sample Fractions ($f_i$), Background Transitions & Purity Evolution  

---

## 1. Staged Population Fractions ($f_i$)

At each stage of the event selection hierarchy, the relative fractional contribution of each process to the total reconstructed sample is calculated as:

$$f_i = \frac{N_i}{\sum_j N_j} \times 100\%$$

![Event Composition and Background Fractions](file:///d:/hep%20forge/figures/phase05/fig01_event_composition_stages.png)

---

## 2. Staged Yields & Fractional Composition Matrix

| Selection Stage | Signal $H \to 4\ell$ Yield [$f_{\text{sig}}$] | Irreducible $ZZ \to 4\ell$ Yield [$f_{\text{ZZ}}$] | Reducible $Z+\text{jets}$ Yield [$f_{\text{DY}}$] | Reducible $t\bar{t}$ Yield [$f_{\text{tt}}$] | Total Expected Sample Yield [$100\%$] |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Pre-Selection ($\ge 4\ell$)** | **$15.15\text{ ev}$** [$5.0\%$] | **$124.80\text{ ev}$** [$41.5\%$] | **$137.50\text{ ev}$** [**$45.7\%$**] | **$23.30\text{ ev}$** [$7.8\%$] | **$300.75\text{ events}$** |
| **1. Lepton Kinematics** | **$13.41\text{ ev}$** [$6.0\%$] | **$107.45\text{ ev}$** [$48.3\%$] | **$85.25\text{ ev}$** [$38.3\%$] | **$16.54\text{ ev}$** [$7.4\%$] | **$222.65\text{ events}$** |
| **2. $Z_1$ Window ($40\text{--}120$)** | **$12.76\text{ ev}$** [$6.8\%$] | **$102.34\text{ ev}$** [$54.6\%$] | **$66.69\text{ ev}$** [$35.6\%$] | **$5.71\text{ ev}$** [$3.0\%$] | **$187.50\text{ events}$** |
| **3. $Z_2$ Window ($12\text{--}120$)** | **$12.09\text{ ev}$** [$8.6\%$] | **$95.47\text{ ev}$** [$68.3\%$] | **$30.39\text{ ev}$** [$21.7\%$] | **$1.91\text{ ev}$** [$1.4\%$] | **$139.86\text{ events}$** |
| **4. Isolation & Vertex ($\text{SIP}_{3D}$)**| **$10.18\text{ ev}$** [$10.8\%$] | **$80.08\text{ ev}$** [**$85.1\%$**] | **$3.85\text{ ev}$** [$4.1\%$] | **$0.07\text{ ev}$** [$0.1\%$] | **$94.18\text{ events}$** |
| **5. Signal Window ($118\text{--}130$)** | **$8.85\text{ ev}$** [**$59.5\%$**] | **$5.67\text{ ev}$** [**$38.1\%$**] | **$0.35\text{ ev}$** [$2.4\%$] | **$0.004\text{ ev}$** [$0.03\%$] | **$14.88\text{ events}$** |

---

## 3. Physical Mechanisms of Composition Transitions

1. **Pre-Selection Phase (Stages 0–1):** Reducible backgrounds dominate ($53.5\%$ of all candidates), led by Drell-Yan $Z+\text{jets}$ ($45.7\%$) where genuine $Z \to \ell\ell$ events are accompanied by two fake tracks.
2. **Resonant Filtering Phase (Stages 2–3):** The $Z_1$ mass cut ($40 < m_{Z_1} < 120\text{ GeV}$) suppresses non-resonant $t\bar{t}$ from $7.4\%$ down to $3.0\%$, and the $Z_2$ cut suppresses low-mass jet combinations.
3. **Lepton Quality Phase (Stage 4):** Applying Particle Flow isolation ($I_{\text{rel}} < 0.40$) and vertex displacement ($\text{SIP}_{3D} < 4.0$) eliminates $>87\%$ of remaining $Z+\text{jets}$ and $>96\%$ of $t\bar{t}$, transforming the sample into an overwhelmingly diboson-dominated state ($85.1\% \ ZZ \to 4\ell$).
4. **Resonance Peak Phase (Stage 5):** In the $118 < m_{4\ell} < 130\text{ GeV}$ signal window, the resonant Higgs signal becomes the majority component ($59.5\%$), yielding an exceptional purity $S/B = 1.469$.
