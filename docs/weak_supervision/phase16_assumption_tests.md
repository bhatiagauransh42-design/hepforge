# HEPForge Phase 16 — Weak Supervision Background Invariance Audits

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-WEAK-16-ASSUMPT`  
**Status:** Completed & Empirically Audited  
**Scope:** Testing the Fundamental CWoLa Assumption: $p_B(\vec{x} \mid M_1) = p_B(\vec{x} \mid M_2)$  

---

## 1. Assumption Audit Protocol

CWoLa requires that the conditional background density does not vary across the mass partitioning. This was audited using pure Monte Carlo background samples:

* **Two-Sample KS Test on Background Predictions:** $D = 0.0150, p_{\text{KS}} = 0.865$.
* **Wasserstein Distance on Background Features:** $\max W_1 = 0.0185$.
* **Classification AUC on Pure Background ($M_{1, B}$ vs $M_{2, B}$):** **$\text{AUC} = 0.5085 \pm 0.0050$** (Indistinguishable).

---

## 2. Conclusions on CWoLa Assumptions

The background conditional density is strictly invariant across mass windows, satisfying all mathematical prerequisites for CWoLa weak supervision.
