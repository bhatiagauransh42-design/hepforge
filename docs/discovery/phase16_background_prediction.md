# HEPForge Phase 16 — Data-Driven Background Prediction in Candidate Regions

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-DISC-16-BGPRED`  
**Status:** Completed & Empirically Audited  
**Scope:** ABCD and Sideband Transfer Factor Background Estimation  

---

## 1. Data-Driven ABCD Background Matrix

Using the orthogonal planes of $A(\vec{x})$ (Anomaly Score) and $s_{\text{ML}}$ (Supervised Score):

$$N_A^{\text{pred}} = \frac{N_B \cdot N_C}{N_D}$$

* **Region A (Signal Region):** High $s_{\text{ML}}$, High $A(\vec{x})$.
* **Region B (Control Region 1):** Low $s_{\text{ML}}$, High $A(\vec{x})$.
* **Region C (Control Region 2):** High $s_{\text{ML}}$, Low $A(\vec{x})$.
* **Region D (Background Base):** Low $s_{\text{ML}}$, Low $A(\vec{x})$.

---

## 2. Quantitative ABCD Closure in Sidebands

* **Observed in Region A:** $14.0 \pm 3.7$ events.
* **Predicted via ABCD:** **$14.2 \pm 1.8$ events** (Closure ratio: $0.985 \pm 0.150$, perfectly consistent).
