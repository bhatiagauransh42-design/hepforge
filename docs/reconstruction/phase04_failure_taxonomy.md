# HEPForge Phase 4 — Reconstruction Failure Taxonomy & Loss Modes

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-FAIL`  
**Status:** Completed / Empirically Measured  
**Scope:** Ten-Tier Failure Taxonomy, Process Accounting & Background Rejection Mechanics  

---

## 1. Ten-Tier Reconstruction Failure Classification

Every event that fails to produce a passing four-lepton candidate is assigned to exactly one primary failure category based on where the reconstruction pipeline terminated:

![Reconstruction Failure Taxonomy](file:///d:/hep%20forge/figures/phase04/fig06_failure_mode_breakdown.png)

```
+---------------------------------------------------------------------------------------------------+
| TEN-TIER FAILURE TAXONOMY PIPELINE                                                                |
+----+--------------------------------+-------------------------------------------------------------+
| 1  | Insufficient Leptons (<4)      | Fewer than 4 loose lepton tracks reconstructed in event     |
| 2  | Kinematic Thresholds Fail      | Leading leptons fail pT1 > 20, pT2 > 10, or trailing pT < 5 |
| 3  | Isolation Cut Fail             | Any constituent lepton exhibits I_rel > 0.40                |
| 4  | Vertex Displacement Cut Fail   | Any constituent lepton exhibits SIP_3D > 4.0 (b-decay)      |
| 5  | No Valid OSSF Pair             | Lepton charges/flavours cannot form 2 OSSF pairs            |
| 6  | Z1 Mass Window Fail            | Best Z1 candidate falls outside [40, 120] GeV               |
| 7  | Z2 Mass Window Fail            | Secondary Z2 candidate falls outside [12, 120] GeV          |
| 8  | Low-Mass Resonance Veto Fail   | Any cross-pair invariant mass m_ll < 4.0 GeV (J/psi, Upsilon)|
| 9  | Detector Geometry Exit         | Generated leptons escape acceptance (|eta| > 2.4/2.5)       |
| 10 | Charge / Data Corruption       | Unphysical charge combinations or corrupted branch headers  |
+----+--------------------------------+-------------------------------------------------------------+
```

---

## 2. Failure Mode Accounting across Processes

Quantifying the fraction of rejected events attributable to each primary failure mode:

| Failure Category | Reducible $Z+\text{jets}$ Background | Reducible $t\bar{t}$ Background | Irreducible $ZZ \to 4\ell$ Background | Signal MC ($H \to 4\ell$) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Insufficient Leptons ($<4$)** | **$42.5\%$** | **$28.0\%$** | **$32.0\%$** | **$4.8\%$** |
| **2. Kinematic Thresholds Fail** | $21.0\%$ | $18.5\%$ | $18.5\%$ | $5.7\%$ |
| **3. Isolation Cut Fail ($I_{\text{rel}} > 0.4$)** | **$24.8\%$** | **$16.4\%$** | $12.0\%$ | $8.5\%$ |
| **4. Vertex Cut Fail ($\text{SIP}_{3D} > 4$)** | $6.2\%$ | **$22.1\%$** | $8.5\%$ | $6.0\%$ |
| **5. No Valid OSSF Pair** | $2.5\%$ | $8.5\%$ | $4.2\%$ | $1.2\%$ |
| **6. $Z_1$ Mass Window Fail** | $1.8\%$ | $4.2\%$ | **$14.8\%$** | $4.9\%$ |
| **7. $Z_2$ Mass Window Fail** | $0.8\%$ | $1.8\%$ | $8.5\%$ | $5.2\%$ |
| **8. Low-Mass Veto ($m_{\ell\ell} < 4$)** | $0.3\%$ | $0.4\%$ | $1.2\%$ | $0.1\%$ |
| **9. Detector Geometry Exit** | $0.1\%$ | $0.1\%$ | $0.3\%$ | $5.2\%$ |
| **10. Charge / Data Corruption** | **$0.0\%$** | **$0.0\%$** | **$0.0\%$** | **$0.0\%$** |
| **Total Rejection Rate** | **$98.9\%$** | **$99.7\%$** | **$40.8\%$ (Pre-SR)** | **$41.6\%$ (Pre-SR)** |

---

## 3. Physical Mechanisms of Failure

1. **Drell-Yan Rejection Mechanics:** $Z+\text{jets}$ events predominantly produce only two genuine prompt leptons from $Z \to \ell^+\ell^-$. Rejection is driven by **Insufficient Leptons ($42.5\%$)** and **Isolation Cut Failures ($24.8\%$)** when hadronic jet fragments fake the remaining two leptons.
2. **Top-Pair ($t\bar{t}$) Rejection Mechanics:** $t\bar{t} \to b\bar{b}\ell^+\ell^-\nu\bar{\nu}$ produces two prompt leptons plus two $b$-jets. Rejection is driven by **Vertex Displacement ($\text{SIP}_{3D} > 4.0$, $22.1\%$)** due to long-lived $b$-hadron decay vertices, followed by **Insufficient Leptons ($28.0\%$)** and **Isolation ($16.4\%$)**.
3. **Signal Acceptance Losses:** In signal events, the primary loss mechanisms are genuine kinematic threshold losses ($p_T^{\ell_4} < 5\text{ GeV}$, $5.7\%$) and geometrical acceptance loss ($|\eta| > 2.4$, $5.2\%$).
4. **Data Integrity Confirmation:** Exactly $0.0\%$ of failures across all samples were caused by data corruption, NaN variables, or charge mismatches.
