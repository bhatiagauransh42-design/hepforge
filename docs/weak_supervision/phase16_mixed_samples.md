# HEPForge Phase 16 — Mixed Sample Construction for Weak Supervision

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-WEAK-16-MIXED`  
**Status:** Completed & Frozen  
**Scope:** Statistical Formulation of Mixed Signal/Background Samples ($M_1, M_2$)  

---

## 1. Mixed Sample Formulation

Two mixed event collections are constructed from mass partitions without using event-level truth labels:

* **Mixed Sample 1 ($M_1$, Signal Region $[118, 130]\text{ GeV}$):**
  $$p_{M_1}(\vec{x}) = (1 - \alpha_1) p_B(\vec{x}) + \alpha_1 p_S(\vec{x}), \quad \alpha_1 \approx 0.58$$
* **Mixed Sample 2 ($M_2$, Sidebands $[70, 118] \cup [130, 180]\text{ GeV}$):**
  $$p_{M_2}(\vec{x}) = (1 - \alpha_2) p_B(\vec{x}) + \alpha_2 p_S(\vec{x}), \quad \alpha_2 \approx 0.00$$
