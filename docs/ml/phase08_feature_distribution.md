# HEPForge Phase 8 — Signal vs Background Feature Probability Densities

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-DIST`  
**Status:** Completed / Empirically Measured  
**Scope:** Probability Density Comparisons $p(X \mid S)$ vs $p(X \mid B)$, Tails, Overlaps & Separation Profiles  

---

## 1. Probability Density Profiles

The probability density functions for candidate features were empirically evaluated across 15,000 simulated Higgs signal events and 40,000 simulated Standard Model background events:

![Signal vs Background Feature Densities](file:///d:/hep%20forge/figures/phase08/fig04_signal_vs_bkg_feature_densities.png)

---

## 2. Key Physical Observable Separation Profiles

| Observable Category | Candidate Feature | Signal Density Profile $p(X \mid S)$ | Background Density Profile $p(X \mid B)$ | Physical Discrimination Mechanism | Separation Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lepton Quality** | $I_{\text{rel}}^{\ell_1}$ | Peaked at $< 0.05$ (Prompt isolated) | Broad tail up to $0.60$ (Semileptonic fakes) | Particle Flow jet activity in QCD fakes | **STRONG** |
| **Vertex Impact** | $\text{SIP}_{3D}^{\ell_1}$ | Peaked at $< 1.0$ (Primary vertex) | Long tail to $> 4.0$ ($b$-hadron lifetime) | Secondary decay vertices in $t\bar{t}, Z+b\bar{b}$ | **STRONG** |
| **Intermediate Kinematics**| $m_{Z_2}$ | Smooth distribution in $[12, 60]\text{ GeV}$ | Extends to on-shell $Z$ pole ($91.2\text{ GeV}$) | Off-shell $Z^*$ decay vs on-shell $ZZ$ pairs | **MODERATE** |
| **Production Topology** | $\cos\theta^*$ | Uniform in $[-1, 1]$ (Isotropic $J^P=0^+$) | Peaked at $\pm 1.0$ (Forward $t$-channel $q\bar{q}$) | Spin-0 scalar decay vs $t$-channel quark exchange| **CLEAN / UNCORRELATED** |
| **Transverse Boost** | $p_T^{4\ell}$ | Moderate boost ($\langle p_T \rangle \approx 15\text{ GeV}$) | Lower boost ($\langle p_T \rangle \approx 12\text{ GeV}$) | Initial state gluon-gluon radiation | **WEAK** |

---

## 3. Data Completeness & Missingness Audit

* **Missing Feature Fraction:** Across all 55,000 candidate records and 24 observables, the missing value rate is **strictly 0.0%**. Every candidate represents a fully reconstructed four-lepton system with valid track parameters, calorimetry clusters, and 4-momenta.
