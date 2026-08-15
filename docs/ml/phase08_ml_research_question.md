# HEPForge Phase 8 — Machine Learning Research Question & Hypotheses

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-RQ`  
**Status:** Completed / Baseline Frozen  
**Scope:** Core ML Research Question, Working Hypotheses & Success Criteria  

---

## 1. Core Machine Learning Research Question

Phase 8 establishes the research foundation to answer:
> **Can we construct a statistically valid, physics-motivated, leakage-controlled feature space for distinguishing $H \to ZZ^{(*)} \to 4\ell$ signal from background while preserving information that could allow ML to discover structure beyond the frozen classical analysis?**

---

## 2. Primary ML Hypotheses ($H_{\text{ML}}$)

1. **Primary Hypothesis ($H_{\text{ML-1}}$ — Non-Linear Interaction Exploitation):**
   * Multivariate learning models (such as Gradient Boosted Decision Trees and Multi-Layer Perceptrons) can discover curved, non-linear phase-space decision boundaries that capture joint energy-momentum and angular correlations between leptons, achieving higher background rejection ($R_B > 90\%$) at equivalent signal efficiency ($\epsilon_S = 58.4\%$) compared to 1D rectangular cuts.
2. **Secondary Hypothesis ($H_{\text{ML-2}}$ — Angular Parity Discrimination):**
   * The 5D Collins-Soper helicity angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$) provide a mass-independent, spin-0 tensor signature that allows ML to suppress the irreducible $q\bar{q} \to ZZ$ continuum without sculpting an artificial resonance bump in background sidebands.
3. **Null Hypothesis ($H_{\text{ML-0}}$ — Classical Optimality):**
   * Classical rectangular selections on $I_{\text{rel}}, \text{SIP}_{3D}, m_{Z_1}, m_{Z_2},$ and $m_{4\ell}$ already capture the maximum accessible Fisher information; multivariate ML yields no statistically significant improvement in profile likelihood discovery significance ($Z_{\text{ML}} \approx Z_{\text{classical}} = 3.031\sigma$).

---

## 3. Objective Success Criteria for Later ML Phases

To confirm $H_{\text{ML-1}}$ over $H_{\text{ML-0}}$ in Phase 11/12, a trained model must achieve:
* **Purity Gain:** $S/B > 1.469$ at signal efficiency $\epsilon_S \ge 58.4\%$.
* **Significance Gain:** Expected discovery significance $Z_{\text{ML}} \ge 3.43\sigma$ (a $+0.40\sigma$ improvement over frozen classical Track A).
* **Mass Invariance:** Sideband shape Kolmogorov-Smirnov test $p_{\text{KS}} > 0.05$ (proving zero mass sculpting).
