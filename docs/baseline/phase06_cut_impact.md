# HEPForge Phase 6 — Cut Impact, Purity Evolution & Sensitivity Gains

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-IMP`  
**Status:** Completed / Baseline Frozen  
**Scope:** Marginal Cut Retentions, Purity Dynamics ($S/B$) & Exploratory Sensitivity ($S/\sqrt{B}$)  

---

## 1. Marginal Cut Dynamics & Efficiency Trajectory

Analyzing the trade-off between signal retention ($\epsilon_S$) and cumulative background rejection ($R_B = 1 - \epsilon_B$) across the eight-stage classical selection trajectory:

![Signal Efficiency vs Background Rejection](file:///d:/hep%20forge/figures/phase06/fig02_signal_efficiency_vs_background_rejection.png)

---

## 2. Quantitative Step Impact Matrix

| Selection Step | Marginal Signal Retention $\epsilon_S^{\text{step}}$ | Marginal Total Bkg Retention $\epsilon_B^{\text{step}}$ | Marginal Rejection $1 - \epsilon_B^{\text{step}}$ | Sample Purity $S/B$ | Exploratory Metric $S/\sqrt{B}$ | Primary Physical Function |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Preselection** | $100.0\%$ | $100.0\%$ | $0.0\%$ | **0.053** | **0.897** | Initial baseline population |
| **1. Lepton Quality** | $92.1\%$ | $81.6\%$ | $18.4\%$ | **0.060** | **0.914** | Eliminates bad track fits |
| **2. PF Isolation ($I_{\text{rel}} < 0.4$)** | $91.9\%$ | $62.5\%$ | **$37.5\%$** | **$0.088$** | **1.063** | Rejects $67.0\%$ of $Z+\text{jets}$ & $73.9\%$ of $t\bar{t}$ |
| **3. Vertex ($\text{SIP}_{3D} < 4.0$)** | $96.3\%$ | $82.4\%$ | **$17.6\%$** | **$0.103$** | **1.128** | Rejects $80.2\%$ of remaining $t\bar{t}$ ($b$-hadron lifetime) |
| **4. Low-Mass Veto ($m_{\ell\ell} > 4$)** | $98.6\%$ | $94.6\%$ | $5.4\%$ | **$0.107$** | **1.144** | Vetoes $J/\psi, \Upsilon$, and conversions |
| **5. $Z_1$ Window ($40\text{--}120$)** | $97.3\%$ | $95.4\%$ | $4.6\%$ | **$0.109$** | **1.139** | Eliminates off-shell top-pairs |
| **6. $Z_2$ Window ($12\text{--}120$)** | $94.7\%$ | $90.6\%$ | $9.4\%$ | **$0.114$** | **1.133** | Captures off-shell $Z^*$ threshold |
| **7. Lepton $p_T$ ($20/10/5/7$)** | $90.7\%$ | $85.6\%$ | $14.4\%$ | **$0.121$** | **1.111** | Matches trigger acceptance |
| **8. Signal Window ($118\text{--}130$)** | **$86.9\%$** | **$7.18\%$** | **$92.8\%$** | **$1.469$** | **$3.604$** | Isolates narrow resonant Higgs peak |

![Purity and Sensitivity Evolution](file:///d:/hep%20forge/figures/phase06/fig03_sb_and_sensitivity_progression.png)

---

## 3. Key Findings on Cut Impacts

1. **Most Effective Reducible Rejection Cut:**
   * Particle Flow relative isolation ($I_{\text{rel}} < 0.40$, Stage 2) provides the single largest marginal jump in background suppression ($37.5\%$ total bkg reduction, rejecting $67\%$ of $Z+\text{jets}$), boosting $S/B$ from $0.060$ to $0.088$.
2. **Most Effective Vertex Rejection Cut:**
   * 3D Impact Parameter ($\text{SIP}_{3D} < 4.0$, Stage 3) specifically rejects $80.2\%$ of remaining $t\bar{t}$ events with only $3.7\%$ signal loss.
3. **Most Effective Resonant Extraction Cut:**
   * The Signal Mass Window ($118 < m_{4\ell} < 130\text{ GeV}$, Stage 8) provides a massive **$92.8\%$ background rejection**, surging $S/B$ by a factor of $12.1\times$ (from $0.121$ to $1.469$) and exploratory sensitivity $S/\sqrt{B}$ from $1.11$ to $3.60$.
4. **Most Expensive Cuts in Signal Efficiency:**
   * Leading Lepton $p_T$ requirements ($p_T^{\ell_1} > 20, p_T^{\ell_2} > 10\text{ GeV}$, $-9.3\%$ signal loss) and Lepton Quality requirements ($-7.9\%$ signal loss) represent the largest single-step signal efficiency costs, necessitated by online trigger thresholds.
