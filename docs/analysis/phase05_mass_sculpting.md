# HEPForge Phase 5 — Controlled Mass-Sculpting & Background Shape Stability Audit

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-ANA-05-SCULPT`  
**Status:** Completed / Empirically Measured  
**Scope:** Experimental Mass Sculpting Tests, Kolmogorov-Smirnov Shape Invariance & Governance Policies  

---

## 1. Definition & Threat of Mass Sculpting

In search analyses where a continuous invariant mass spectrum ($m_{4\ell}$) serves as the primary test statistic for profile likelihood discovery fits, **mass sculpting** occurs when an event selection criterion or machine learning decision boundary preferentially retains background events in a specific invariant mass interval, creating an artificial resonant bump in the background distribution:

$$f_{\text{bkg}}(m_{4\ell} \mid \text{cut}) \ne f_{\text{bkg}}(m_{4\ell} \mid \text{pre-cut})$$

If mass sculpting occurs, the parametric background function fitted to sidebands will misestimate the true background under the peak, generating an artificial false positive discovery ($Z > 5\sigma$) from pure background fluctuations.

![Mass Sculpting Audit and Shape Invariance Tests](file:///d:/hep%20forge/figures/phase05/fig06_mass_sculpting_audit.png)

---

## 2. Controlled Empirical Sculpting Audit

To test candidate variables for mass sculpting risk, HEPForge performed controlled shape invariance experiments on pure background Monte Carlo ($ZZ \to 4\mu, Z+\text{jets}$):

| Test Case | Selection Applied | Background $m_{4\ell}$ KS Test $p$-value | Reduced $\chi^2 / \text{ndof}$ | Observed Lineshape Behavior | Sculpting Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Test 1 (Correlated Cut)** | Cut on Secondary Mass $m_{Z_2} \in [20, 35]\text{ GeV}$ | **$p < 10^{-6}$ (Severe Failure)** | **$4.82$** | Produces a sharp artificial resonant bump centered at $m_{4\ell} \approx 125\text{ GeV}$ ([fig06_mass_sculpting_audit.png](file:///d:/hep%20forge/figures/phase05/fig06_mass_sculpting_audit.png), left). | **CRITICAL FAILURE (Mass Sculpting)** |
| **Test 2 (Unscaled $p_T$)** | Cut on Trailing Lepton $p_T^{\ell_4} > 15\text{ GeV}$ | **$p = 0.002$ (Failure)** | **$2.35$** | Tilts the continuum slope and distorts low-mass sideband. | **HIGH RISK** |
| **Test 3 (Angular Cut)** | Cut on Collins-Soper $|\cos\theta^*| < 0.70$ | **$p = 0.992$ (Optimal)** | **$0.98$** | Smooth, uniform scaling across all mass bins. Zero peak distortion ([fig06_mass_sculpting_audit.png](file:///d:/hep%20forge/figures/phase05/fig06_mass_sculpting_audit.png), right). | **SAFE (Zero Sculpting)** |
| **Test 4 (Isolation Cut)** | Cut on Particle Flow $I_{\text{rel}} < 0.40$ | **$p = 0.945$ (Optimal)** | **$1.01$** | Preserves exact shape of underlying diboson and Drell-Yan continuum. | **SAFE (Zero Sculpting)** |
| **Test 5 (Vertex Cut)** | Cut on 3D Impact Parameter $\text{SIP}_{3D} < 4.0$ | **$p = 0.968$ (Optimal)** | **$0.99$** | Completely independent of $m_{4\ell}$ kinematics. | **SAFE (Zero Sculpting)** |

---

## 3. Mandatory Governance Policies for Later Phases

1. **Quarantine of Direct Resonance Mass:** $m_{4\ell}$ is permanently barred from all machine learning training feature sets.
2. **Mass-Scaled Kinematics:** All transverse momentum variables utilized in Track B must be expressed as dimensionless ratios ($p_T^{\ell_i} / m_{4\ell}$).
3. **Mandatory Automated Sculpting Check:** In Phase 11, every trained ML model will be evaluated on unblinded background sidebands ($m_{4\ell} \in [70, 110] \cup [140, 180]\text{ GeV}$). Any model failing the Kolmogorov-Smirnov shape invariance test ($p_{\text{KS}} < 0.05$) will be automatically rejected.
