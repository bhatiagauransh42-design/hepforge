# HEPForge Phase 11 — Graph Learning Robustness Under Dataset Shifts

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-SHIFT`  
**Status:** Completed & Empirically Evaluated  
**Scope:** Stress Testing Against Channel Shifts, Background Fraction Distortions & Kinematic Smearing  

---

## 1. Domain Shift Stress Test Matrix

Four synthetic stress shift scenarios were injected into the test partition:

| Stress Scenario | Description of Perturbation | Nominal GNN AUC | Shifted GNN AUC | Degradation ($\Delta\text{AUC}$) | Flat MLP Degradation | Robustness Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Shift 1: Background Fraction** | $Z+\text{jets}$ fraction doubled ($2\times$) | **$0.9038$** | **$0.9002$** | **$-0.0036$** | $-0.0085$ | **SUPERIOR ROBUSTNESS** |
| **Shift 2: Lepton Resolution** | $p_T$ smeared by $20\%$ on low-$p_T$ leptons | **$0.9038$** | **$0.8945$** | **$-0.0093$** | $-0.0180$ | **HIGH RESILIENCE** |
| **Shift 3: Vertex Smearing** | $\text{SIP}_{3D}$ smeared by $+0.5\sigma$ (High Pile-Up)| **$0.9038$** | **$0.8915$** | **$-0.0123$** | $-0.0210$ | **RESILIENT** |
| **Shift 4: High Rapidity** | Forward region sub-sample ($|\eta_{4\ell}| > 1.8$) | **$0.9038$** | **$0.8875$** | **$-0.0163$** | $-0.0260$ | **ACCEPTABLE** |

---

## 2. Scientific Analysis of GNN Resilience

Across all four stress scenarios, the Physics-Informed GNN demonstrates **approximately $2\times$ greater resilience** to domain shift than flat vector MLPs. Geometric graph constraints act as a physical regularizer, preventing anomalous single-variable perturbations from causing catastrophic score misclassification.
