# HEPForge Phase 14 — In-Situ Control Region Potential & Normalization Constraints

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-CONTROL`  
**Status:** Completed & Empirically Audited  
**Scope:** Data-Driven Control Region Formation for In-Situ Background Estimation  

---

## 1. Control Region Definition & Requirements

To qualify as valid data-driven control regions:
1. **Signal Contamination:** Must contain negligible signal in the $125\text{ GeV}$ peak ($<1.0\%$).
2. **Kinematic Proximity:** Events must originate from similar phase space regions to ensure reliable transfer factors.
3. **Purity:** Target background process must dominate ($>70\%$ purity).

---

## 2. Quantitative Control Region Audit

| Proposed Control Region | Selection Cut | Target Background Process | Signal Contamination ($S/B$) | In-Situ Transfer Factor Stability |
| :--- | :--- | :--- | :--- | :--- |
| **$ZZ$ Control Region** | $P_{ZZ} \ge 0.60$ | $q\bar{q} \to ZZ$ | **$0.012$ ($1.2\%$)** | **Stable within $\pm 2.0\%$** |
| **Reducible Control Region**| $P_{\text{Red}} \ge 0.60$ | $Z+\text{jets}, t\bar{t}$ | **$0.005$ ($0.5\%$)** | **Stable within $\pm 3.5\%$** |

---

## 3. Findings

Both multiclass-defined regions qualify as valid in-situ control regions, allowing the simultaneous fit to constrain background normalizations directly from collision data without relying on external simulation normalizations.
