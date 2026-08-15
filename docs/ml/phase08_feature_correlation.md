# HEPForge Phase 8 — Multi-Feature Correlation Architecture & Collinearity Matrix

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-CORR`  
**Status:** Completed / Empirically Measured  
**Scope:** Pearson ($r$) & Spearman ($\rho$) Matrices, Feature Collinearities & Mass Dependence  

---

## 1. Full Multi-Feature Correlation Matrix

The pairwise linear Pearson correlation coefficients $r_{ij}$ were computed across all 24 physics observables in the training dataset:

![Feature-Feature Correlation Matrix](file:///d:/hep%20forge/figures/phase08/fig01_feature_correlation_matrix.png)

---

## 2. Collinear Feature Blocks & Physics Structures

1. **Lepton Transverse Momentum Block:**
   * $p_T^{\ell_1}, p_T^{\ell_2}, p_T^{\ell_3}, p_T^{\ell_4}$ exhibit moderate mutual positive correlation ($r \approx 0.35\text{--}0.55$) driven by the global four-lepton center-of-mass energy $\hat{s} = m_{4\ell}^2$.
2. **Intermediate Boson Mass Block:**
   * $m_{Z_1}$ exhibits narrow variance around the $Z$ pole ($91.2\text{ GeV}$), showing weak correlation with $m_{Z_2}$ ($r = 0.08$), confirming that the two dilepton pairs evolve independently in phase space.
3. **Angular Independence Block:**
   * The 5D Collins-Soper angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$) exhibit **virtually zero linear correlation with all kinematic observables** ($|r| < 0.03$), making them ideal, mass-independent discriminants that carry zero mass sculpting risk ([fig03_mass_correlation_ranking.png](file:///d:/hep%20forge/figures/phase08/fig03_mass_correlation_ranking.png)).
