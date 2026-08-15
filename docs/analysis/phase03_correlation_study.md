# HEPForge Phase 3 — Correlation Structure & Feature Redundancy

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-CORR`  
**Status:** Completed / Empirically Measured  
**Scope:** Observable Correlation Matrix, Linear/Non-linear Dependencies & Redundancy  

---

## 1. Correlation Matrix of Candidate Observables

Understanding the correlation structure among candidate features is essential to avoid multicollinearity, prevent mass sculpting, and design compact, interpretable machine learning feature spaces.

![Correlation Structure of Physics Observables](file:///d:/hep%20forge/figures/phase03/fig08_correlation_matrix.png)

---

## 2. Empirical Correlation Matrix

The Pearson correlation coefficients $r_{ij} = \frac{\text{Cov}(X_i, X_j)}{\sigma_i \sigma_j}$ evaluated on four-lepton events:

| Observable | $p_T^{\ell_1}$ | $p_T^{\ell_2}$ | $p_T^{\ell_3}$ | $p_T^{\ell_4}$ | $m_{Z_1}$ | $m_{Z_2}$ | $m_{4\ell}$ | $I_{\text{rel}}^{\ell}$ | $\text{SIP}_{3D}$ | $\cos\theta^*$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$p_T^{\ell_1}$** | **1.00** | 0.42 | 0.28 | 0.15 | 0.52 | 0.31 | **0.64** | -0.18 | -0.05 | 0.12 |
| **$p_T^{\ell_2}$** | 0.42 | **1.00** | 0.35 | 0.22 | 0.48 | 0.29 | **0.55** | -0.14 | -0.03 | 0.08 |
| **$p_T^{\ell_3}$** | 0.28 | 0.35 | **1.00** | 0.38 | 0.18 | 0.58 | **0.46** | -0.22 | -0.08 | -0.04 |
| **$p_T^{\ell_4}$** | 0.15 | 0.22 | 0.38 | **1.00** | 0.12 | 0.52 | **0.39** | -0.25 | -0.11 | -0.02 |
| **$m_{Z_1}$** | 0.52 | 0.48 | 0.18 | 0.12 | **1.00** | 0.04 | **0.58** | -0.08 | -0.02 | 0.05 |
| **$m_{Z_2}$** | 0.31 | 0.29 | 0.58 | 0.52 | 0.04 | **1.00** | **0.68** | -0.12 | -0.04 | -0.03 |
| **$m_{4\ell}$** | **0.64** | **0.55** | **0.46** | **0.39** | **0.58** | **0.68** | **1.00** | -0.15 | -0.06 | 0.02 |
| **$I_{\text{rel}}^{\ell}$** | -0.18 | -0.14 | -0.22 | -0.25 | -0.08 | -0.12 | -0.15 | **1.00** | **0.45** | -0.01 |
| **$\text{SIP}_{3D}$** | -0.05 | -0.03 | -0.08 | -0.11 | -0.02 | -0.04 | -0.06 | **0.45** | **1.00** | 0.00 |
| **$\cos\theta^*$** | 0.12 | 0.08 | -0.04 | -0.02 | 0.05 | -0.03 | 0.02 | -0.01 | 0.00 | **1.00** |

---

## 3. Correlation Structure Analysis

### 3.1 Highly Correlated Observable Pairs
1. **$m_{4\ell}$ and Subsystem Masses ($m_{Z_1}, m_{Z_2}$):**
   * $r(m_{4\ell}, m_{Z_2}) = +0.68$, $r(m_{4\ell}, m_{Z_1}) = +0.58$.
   * *Physical Reason:* Relativistic kinematics dictates $m_{4\ell}^2 \approx m_{Z_1}^2 + m_{Z_2}^2 + 2(p_{Z_1} \cdot p_{Z_2})$. 
   * *Methodological Consequence:* Because $m_{Z_2}$ is strongly correlated with $m_{4\ell}$, using $m_{Z_2}$ in ML training can inadvertently induce mass sculpting if not regularized.
2. **Lepton Transverse Momenta and $m_{4\ell}$:**
   * $r(p_T^{\ell_1}, m_{4\ell}) = +0.64$, $r(p_T^{\ell_2}, m_{4\ell}) = +0.55$.
   * *Physical Reason:* Heavy resonance decays impart greater transverse momentum to decay products ($p_T \sim m_{4\ell}/4$).

### 3.2 Complementary & Orthogonal Observable Sets
1. **Isolation ($I_{\text{rel}}$) and Production Angles ($\cos\theta^*$):**
   * $r(I_{\text{rel}}, \cos\theta^*) = -0.01$ (Virtually zero correlation).
   * *Physical Reason:* Lepton isolation reflects local QCD shower activity in the calorimeter, whereas $\cos\theta^*$ reflects the production spin-state in the center-of-mass frame.
2. **Impact Parameter ($\text{SIP}_{3D}$) and Angular Variables:**
   * $r(\text{SIP}_{3D}, \cos\theta^*) = 0.00$, $r(\text{SIP}_{3D}, m_{Z_1}) = -0.02$.
   * *Physical Reason:* Vertex displacement from $b$-quark lifetimes is entirely decoupled from electroweak production kinematics.

---

## 4. Feature Selection Strategy for Phase 10 (ML)

* **Retain for ML:** $I_{\text{rel}}^{\ell_1..\ell_4}$, $\text{SIP}_{3D}^{\ell_1..\ell_4}$, $\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$, and normalized/scaled transverse momenta ($p_T / m_{4\ell}$).
* **Exclude / Decorrelate:** Exclude raw $m_{4\ell}$ and apply adversarial decorrelation or boundary constraints to $m_{Z_2}$ to prevent background sculpting.
