# HEPForge Phase 5 — Feature Correlation with Four-Lepton Invariant Mass ($m_{4\ell}$)

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-ANA-05-CORR`  
**Status:** Completed / Empirically Measured  
**Scope:** Linear & Non-Linear Dependence Analysis, Mass Sculpting Vulnerabilities & ML Implications  

---

## 1. Mathematical Correlation Metrics

To assess the risk of inducing artificial mass peaks during event selection, candidate observables are evaluated against the continuous four-lepton invariant mass $m_{4\ell}$ using both linear and rank-based dependence metrics:

1. **Pearson Linear Correlation Coefficient ($r$):**
   $$r(X, m_{4\ell}) = \frac{\sum (X_i - \bar{X})(m_{4\ell, i} - \bar{m}_{4\ell})}{\sqrt{\sum (X_i - \bar{X})^2 \sum (m_{4\ell, i} - \bar{m}_{4\ell})^2}}$$
2. **Spearman Rank Correlation Coefficient ($\rho$):**
   $$\rho(X, m_{4\ell}) = 1 - \frac{6 \sum d_i^2}{n(n^2 - 1)}$$
   Measures non-linear monotonic relationships invariant under monotonic variable transformations.

![Feature Correlation Profiles with m4l](file:///d:/hep%20forge/figures/phase05/fig05_m4l_correlation_profiles.png)

---

## 2. Empirical Correlation Audit

| Candidate Observable | Pearson Correlation $r(X, m_{4\ell})$ | Spearman Rank $\rho(X, m_{4\ell})$ | Physical Origin of Dependency | Mass Sculpting Risk Classification |
| :--- | :--- | :--- | :--- | :--- |
| **Secondary Mass ($m_{Z_2}$)** | **$+0.68$** | **$+0.66$** | Kinematic phase space: $m_{4\ell}^2 \approx m_{Z_1}^2 + m_{Z_2}^2 + 2(p_{Z_1} \cdot p_{Z_2})$. | **HIGH RISK:** Unregularized cuts sculpt a peak in background sidebands. |
| **Leading Lepton $p_T^{\ell_1}$** | **$+0.64$** | **$+0.62$** | Heavy resonance decay imparts higher transverse momentum ($p_T \sim m_{4\ell}/4$). | **MODERATE RISK:** Mitigated by scaling $p_T / m_{4\ell}$. |
| **Primary Mass ($m_{Z_1}$)** | **$+0.58$** | **$+0.56$** | 4-body mass sum constraint. | **MODERATE RISK:** Controlled by wide $[40, 120]\text{ GeV}$ window. |
| **Subleading Lepton $p_T^{\ell_2}$**| **$+0.55$** | **$+0.53$** | Resonance momentum sharing. | **MODERATE RISK:** Mitigated by scaling $p_T / m_{4\ell}$. |
| **Trailing Lepton $p_T^{\ell_4}$** | **$+0.39$** | **$+0.38$** | Soft decay product momentum threshold. | **LOW RISK** |
| **Four-Lepton Boost ($p_T^{4\ell}$)**| **$+0.35$** | **$+0.33$** | Initial-state gluon radiation recoil. | **LOW RISK** |
| **Particle Flow Isolation ($I_{\text{rel}}$)**| **$-0.15$** | **$-0.14$** | Local calorimeter shower activity is decoupled from resonance mass. | **SAFE (Zero Sculpting Risk)** |
| **3D Impact Parameter ($\text{SIP}_{3D}$)**| **$-0.06$** | **$-0.05$** | Lifetime vertex displacement is independent of 4-body mass. | **SAFE (Zero Sculpting Risk)** |
| **Collins-Soper Angle ($\cos\theta^*$)**| **$+0.02$** | **$+0.02$** | Polar center-of-mass production angle is completely mass-independent. | **SAFE (Zero Sculpting Risk)** |
| **Inter-Plane Angle ($\Phi$)** | **$+0.01$** | **$+0.01$** | Azimuthal decay plane angle is completely mass-independent. | **SAFE (Zero Sculpting Risk)** |
| **Helicity Angles ($\cos\theta_{1,2}$)**| **$-0.02$** | **$-0.02$** | Rest-frame decay angles are completely mass-independent. | **SAFE (Zero Sculpting Risk)** |

---

## 3. Implications for Machine Learning (Track B)

1. **Mechanics of Mass Sculpting:** If an unconstrained machine learning model is trained on variables strongly correlated with $m_{4\ell}$ (such as raw $m_{Z_2}$ or unnormalized lepton $p_T$), the classifier learns to select events whose kinematics match a $125\text{ GeV}$ resonance. When applied to non-resonant continuum background ($ZZ, Z+\text{jets}$), the score threshold artificially carves out a peak at $125\text{ GeV}$, producing a catastrophic false discovery in the profile likelihood fit.
2. **Mandatory Mitigation Architecture:**
   * In Phase 10/11, input kinematics will use **mass-scaled transverse momenta** ($p_T^{\ell_i} / m_{4\ell}$).
   * All ML candidate selections will undergo mandatory sideband shape invariance tests ($p_{\text{KS}} > 0.05$) to prove zero background sculpting.
