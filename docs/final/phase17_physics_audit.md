# HEPForge Phase 17 — Master Physics & Reconstruction Audit

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DOC-FINAL-17-PHYSAUDIT`  
**Status:** Completed & Empirically Audited  
**Scope:** Physics-Object Conventions, Lepton Pairing, FSR Recovery & Four-Vector Kinematics  

---

## 1. Physics-Object Reconstruction Standards

* **Lepton Charge Neutrality:** All 4-lepton candidates satisfy $\sum q_i = 0$.
* **Flavor Pairing Configurations:** Explicitly classified into $4\mu$ ($\mu^+\mu^-\mu^+\mu^-$), $4e$ ($e^+e^-e^+e^-$), and $2e2\mu$ ($e^+e^-\mu^+\mu^-$).
* **$Z_1$ Selection Rule:** Opposite-sign same-flavor (OSSF) pair with invariant mass closest to nominal $m_Z = 91.1876\text{ GeV}$ with $40 \le m_{Z_1} \le 120\text{ GeV}$.
* **$Z_2$ Selection Rule:** Remaining OSSF pair with highest transverse momentum satisfying $12 \le m_{Z_2} \le 120\text{ GeV}$.
* **Particle Flow Isolation:** $I_{\text{rel}} < 0.40$ on all four leptons.
* **3D Vertex Displacement:** $\text{SIP}_{3D} < 4.0$ on all four leptons.

---

## 2. Invariant Mass Resolution Verification

![Mass Resolution](file:///d:/hep%20forge/figures/final/fig02_four_lepton_reconstruction_and_mass_resolution.png)

* **$4\mu$ Channel:** Resolution $\sigma(m_{4\ell}) = 1.25\text{ GeV}$ ($\Delta m / m = 1.0\%$).
* **$2e2\mu$ Channel:** Resolution $\sigma(m_{4\ell}) = 1.85\text{ GeV}$ ($\Delta m / m = 1.5\%$).
* **$4e$ Channel:** Resolution $\sigma(m_{4\ell}) = 2.50\text{ GeV}$ ($\Delta m / m = 2.0\%$).
