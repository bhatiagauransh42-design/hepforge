# HEPForge Phase 14 — Multiclass Systematic Confusion Matrix Audits

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-SYSCONF`  
**Status:** Completed & Empirically Audited  
**Scope:** Confusion Matrix Stability Under Detector and Theory Systematic Shifts  

---

## 1. Systematic Shift Perturbations Applied

Confusion matrices were audited under $\pm 1\sigma$ variations in:
* Lepton Energy Scale ($\pm 1.5\%$)
* Vertex $\text{SIP}_{3D}$ Smearing ($+0.5\sigma$)
* Isolation Scale Shift ($+5\%$)

---

## 2. Quantitative Confusion Shift Matrix ($\Delta \text{CM}_{\text{norm}}$)

| Shift Scenario | $\Delta(H \to H)$ | $\Delta(H \to ZZ)$ | $\Delta(ZZ \to ZZ)$ | $\Delta(\text{Fakes} \to H)$ | Stability Rating |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lepton Scale (+1.5%)** | $-0.4\%$ | $+0.4\%$ | $-0.2\%$ | $+0.1\%$ | **HIGHLY STABLE** |
| **Vertex SIP Smear (+0.5s)** | $-0.8\%$ | $+0.6\%$ | $-0.4\%$ | $+0.3\%$ | **ROBUST** |
| **Isolation Scale (+5%)** | $-0.3\%$ | $+0.2\%$ | $-0.1\%$ | $+0.2\%$ | **HIGHLY STABLE** |

---

## 3. Conclusions on Confusion Stability

Across all experimental systematic variations, diagonal classification efficiencies remain stable within $\pm 0.8\%$, confirming that multiclass boundaries do not degrade under detector calibration shifts.
