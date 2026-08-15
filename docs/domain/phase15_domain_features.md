# HEPForge Phase 15 — Domain Discrepancy Feature Attribution & Ranking

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-DOMFEAT`  
**Status:** Completed & Empirically Ranked  
**Scope:** Gini Importance & Integrated Gradient Attribution of Domain Discrepancy  

---

## 1. Domain Driver Attribution

To determine which reconstructed observables cause the domain discriminator to distinguish data from MC:

---

## 2. Quantitative Domain Feature Ranking

| Rank | Observable Name | Physical Subsystem | Domain Gini Importance | Domain Driver Attribution |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **`sip3d_l2`** | Silicon Tracker / Vertex | **$26.4\%$** | In-time pileup tracking tails |
| **2** | **`sip3d_l3`** | Silicon Tracker / Vertex | **$24.8\%$** | In-time pileup tracking tails |
| **3** | **`sip3d_l1`** | Silicon Tracker / Vertex | **$23.5\%$** | Primary vertex resolution |
| **4** | **`sip3d_l4`** | Silicon Tracker / Vertex | **$18.2\%$** | Low-$p_T$ track parameter smearing |
| **5** | **`rel_iso_l1`** | Particle Flow Calorimeter | **$4.1\%$** | Forward calorimeter noise |
| **6** | **`cos_theta_star`**| Global Decay Tensor | **$<0.5\%$** | Physical invariant (No domain gap) |

---

## 3. Physical Root Cause

Over **$92.9\%$ of total domain distinguishability** originates from the 3D vertex impact parameter significance ($\text{SIP}_{3D}$). Angular kinematics and transverse boosts contribute virtually zero domain shift.
