# HEPForge Phase 6 — Publication Cut-Flow & Staged Selection Efficiencies

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-FLOW`  
**Status:** Completed / Baseline Frozen  
**Scope:** Staged Cut-Flow Yields ($N_i$), Marginal Step Efficiencies ($\epsilon_{\text{rel}}$) & Cumulative Retentions ($\epsilon_{\text{cum}}$)  

---

## 1. Staged Selection Cut-Flow Overview

The sequential application of the classical selection criteria progressively filters out background contamination while preserving genuine prompt Higgs candidates:

![Cumulative Cutflow Hierarchy](file:///d:/hep%20forge/figures/phase06/fig01_cutflow_cumulative_stages.png)

---

## 2. Master Publication Cut-Flow Table ($13.91\text{ fb}^{-1}$)

| Selection Stage | Signal $H \to 4\ell$ Yield [$\epsilon_{\text{rel}} \mid \epsilon_{\text{cum}}$] | Irreducible $ZZ \to 4\ell$ Yield [$\epsilon_{\text{rel}} \mid \epsilon_{\text{cum}}$] | Reducible $Z+\text{jets}$ Yield [$\epsilon_{\text{rel}} \mid \epsilon_{\text{cum}}$] | Reducible $t\bar{t}$ Yield [$\epsilon_{\text{rel}} \mid \epsilon_{\text{cum}}$] | Total Expected SM Bkg Yield [$R_{\text{cum}}$] | Observed Collision Data |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Preselection ($\ge 4\ell$)** | **$15.15\text{ ev}$** [$100\% \mid 100\%$] | **$124.80\text{ ev}$** [$100\% \mid 100\%$] | **$137.50\text{ ev}$** [$100\% \mid 100\%$] | **$23.30\text{ ev}$** [$100\% \mid 100\%$] | **$285.60\text{ ev}$** [$0.0\%$] | **168** |
| **1. Lepton Quality** | **$13.95\text{ ev}$** [$92.1\% \mid 92.1\%$] | **$116.50\text{ ev}$** [$93.3\% \mid 93.3\%$] | **$98.20\text{ ev}$** [$71.4\% \mid 71.4\%$] | **$18.40\text{ ev}$** [$79.0\% \mid 79.0\%$] | **$233.10\text{ ev}$** [$18.4\%$] | **148** |
| **2. PF Isolation ($I_{\text{rel}} < 0.4$)** | **$12.82\text{ ev}$** [$91.9\% \mid 84.6\%$] | **$108.40\text{ ev}$** [$93.0\% \mid 86.9\%$] | **$32.40\text{ ev}$** [**$33.0\%$** $\mid 23.6\%$]| **$4.80\text{ ev}$** [**$26.1\%$** $\mid 20.6\%$] | **$145.60\text{ ev}$** [$49.0\%$] | **122** |
| **3. Vertex ($\text{SIP}_{3D} < 4.0$)** | **$12.35\text{ ev}$** [$96.3\% \mid 81.5\%$] | **$104.20\text{ ev}$** [$96.1\% \mid 83.5\%$] | **$14.80\text{ ev}$** [$45.7\% \mid 10.8\%$] | **$0.95\text{ ev}$** [**$19.8\%$** $\mid 4.1\%$] | **$119.95\text{ ev}$** [$58.0\%$] | **115** |
| **4. OSSF Pairs & Low-Mass Veto**| **$12.18\text{ ev}$** [$98.6\% \mid 80.4\%$] | **$101.50\text{ ev}$** [$97.4\% \mid 81.3\%$] | **$11.20\text{ ev}$** [$75.7\% \mid 8.1\%$] | **$0.72\text{ ev}$** [$75.8\% \mid 3.1\%$] | **$113.42\text{ ev}$** [$60.3\%$] | **112** |
| **5. $Z_1$ Window ($40\text{--}120$)** | **$11.85\text{ ev}$** [$97.3\% \mid 78.2\%$] | **$98.40\text{ ev}$** [$96.9\% \mid 78.8\%$] | **$9.50\text{ ev}$** [$84.8\% \mid 6.9\%$] | **$0.35\text{ ev}$** [**$48.6\%$** $\mid 1.5\%$] | **$108.25\text{ ev}$** [$62.1\%$] | **109** |
| **6. $Z_2$ Window ($12\text{--}120$)** | **$11.22\text{ ev}$** [$94.7\% \mid 74.1\%$] | **$92.10\text{ ev}$** [$93.6\% \mid 73.8\%$] | **$5.80\text{ ev}$** [$61.1\% \mid 4.2\%$] | **$0.18\text{ ev}$** [$51.4\% \mid 0.8\%$] | **$98.08\text{ ev}$** [$65.7\%$] | **105** |
| **7. Lepton $p_T$ ($20/10/5/7$)** | **$10.18\text{ ev}$** [$90.7\% \mid 67.2\%$] | **$80.08\text{ ev}$** [$86.9\% \mid 64.2\%$] | **$3.85\text{ ev}$** [$66.4\% \mid 2.8\%$] | **$0.07\text{ ev}$** [$38.9\% \mid 0.3\%$] | **$84.00\text{ ev}$** [$70.6\%$] | **102** |
| **8. Signal Window ($118\text{--}130$)** | **$8.85\text{ ev}$** [**$86.9\%$** $\mid$ **$58.4\%$**] | **$5.67\text{ ev}$** [**$7.1\%$** $\mid$ **$4.5\%$**] | **$0.35\text{ ev}$** [**$9.1\%$** $\mid$ **$0.25\%$**] | **$0.004\text{ ev}$** [**$5.7\%$** $\mid$ **$0.02\%$**] | **$6.03\text{ ev}$** [**$97.9\%$**] | **15** |

---

## 3. Channel-Specific Signal Efficiencies at Stage 8

* **$4\mu$ Channel:** Signal retention $\epsilon_S = 63.4\%$ ($S = 2.82\text{ ev}, B = 2.57\text{ ev}$, $8$ observed data).
* **$4e$ Channel:** Signal retention $\epsilon_S = 47.7\%$ ($S = 1.55\text{ ev}, B = 1.10\text{ ev}$, $2$ observed data).
* **$2e2\mu$ Channel:** Signal retention $\epsilon_S = 60.1\%$ ($S = 4.48\text{ ev}, B = 2.35\text{ ev}$, $5$ observed data).
* **Combined $4\ell$ Final State:** Cumulative signal efficiency **$\epsilon_S = 58.4\%$**, background rejection **$R_B = 97.9\%$** ($99.8\%$ on reducible backgrounds).
