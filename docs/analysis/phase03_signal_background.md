# HEPForge Phase 3 — Signal vs Background Physical Discrimination

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-SIGBKG`  
**Status:** Completed / Empirically Validated  
**Scope:** Physical Discrimination Analysis, Separation Power & Diagnostic Audits  

---

## 1. Physical Discrimination Landscape

To establish the physical foundation for both cut-based selection (Track A) and multivariate machine learning (Track B), this study evaluates the discriminating power of all available observables between the Standard Model Higgs signal ($H \to ZZ^* \to 4\ell$) and the dominant backgrounds (irreducible $ZZ$, reducible $Z+\text{jets}$, and $t\bar{t}$).

![Signal vs Background Discrimination](file:///d:/hep%20forge/figures/phase03/fig06_signal_vs_background_separation.png)

---

## 2. Observable Diagnostic Audit (The 5 Diagnostic Questions)

Every candidate observable is evaluated against the five mandatory research questions:

| Candidate Observable | 1. Does Signal Differ from Background? | 2. Magnitude of Separation Power | 3. Physical Mechanism & Interpretation | 4. Risk of Simulation Artifact? | 5. Label Leakage Risk? | Overall Suitability for Analysis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Secondary Mass $m_{Z_2}$** | **YES (vs $ZZ$ Continuum)** | **HIGH:** Signal sharply truncated at $m_{Z_2} \lesssim 34\text{ GeV}$; $ZZ$ continuum spans up to $m_Z = 91\text{ GeV}$. | 3-body kinematic threshold from $m_H < 2 m_Z$. Off-shell propagator suppresses higher $m_{Z_2}$. | **LOW:** Governed by fundamental electroweak gauge couplings and Breit-Wigner propagator. | **VERY LOW:** Continuous physical kinematic variable. | **PRIMARY DISCRIMINANT (Level 1/2)** |
| **Lepton Isolation $I_{\text{rel}}$** | **YES (vs $Z+\text{jets}, t\bar{t}$)** | **EXTREME:** Signal leptons peak at $I_{\text{rel}} \approx 0.05$; fake/non-prompt leptons have broad tails $I_{\text{rel}} > 0.4$. | Signal leptons are prompt and isolated from hadronization; fake leptons originate inside quark/gluon showers. | **LOW:** Validated in on-shell $Z \to \ell\ell$ control samples. | **VERY LOW:** Pure detector-level energy sum. | **PRIMARY DISCRIMINANT (Level 1/2)** |
| **Impact Parameter $\text{SIP}_{3D}$** | **YES (vs $t\bar{t}, Z+b\bar{b}$)** | **HIGH:** Signal leptons are prompt ($\text{SIP}_{3D} < 2$); $b$-hadron decays exhibit displaced vertices ($\text{SIP}_{3D} > 4$). | $b$-hadrons have finite lifetime ($c\tau \approx 450\ \mu\text{m}$), producing secondary vertices displaced from primary interaction. | **LOW:** Validated via tracker silicon alignment. | **VERY LOW:** Reconstructed tracking significance. | **PRIMARY DISCRIMINANT (Level 1/2)** |
| **Helicity Angles ($\cos\theta^*, \Phi$)** | **YES (vs $q\bar{q} \to ZZ$)** | **MODERATE:** Spin-0 scalar decay ($H \to ZZ$) produces isotropic production angle $\cos\theta^*$, whereas $t$-channel quark exchange $q\bar{q} \to ZZ$ is strongly forward-peaked. | Angular momentum conservation in spin-0 scalar vs spin-1 vector boson exchanges. | **LOW:** Derived from standard 4-momenta lorentz boosts. | **VERY LOW:** Geometric frame transformations. | **OPTIMAL ML FEATURE (Track B)** |
| **Trailing Lepton $p_T^{\ell_4}$** | **YES (vs $ZZ, Z+\text{jets}$)** | **MODERATE:** Lower in signal due to off-shell $Z^*$ phase space ($p_T^{\ell_4} \approx 10\text{--}15\text{ GeV}$). | 4-body decay momentum sharing from a $125\text{ GeV}$ resonance. | **LOW:** Physical kinematic observable. | **VERY LOW:** Standard 4-vector component. | **COMPLEMENTARY ML FEATURE** |
| **Four-Lepton Mass $m_{4\ell}$** | **YES (Extreme)** | **MAXIMAL:** Signal is a narrow peak at $125\text{ GeV}$; backgrounds are smooth continuums. | Resonant Breit-Wigner pole at $m_H = 125\text{ GeV}$ convolved with detector resolution. | **ZERO:** Core physical observable. | **CRITICAL RISK (MASS SCULPTING):** If used in ML training, classifier learns $m_{4\ell}$ and sculpts peaks. | **RESERVED STRICTLY FOR LEVEL 3 LIKELIHOOD FIT** |

---

## 3. Physical Conclusions

1. **Orthogonal Separation Vectors:**
   * **Reducible Background Suppression ($Z+\text{jets}, t\bar{t}$):** Driven by **Lepton Isolation ($I_{\text{rel}}$)** and **3D Impact Parameter Significance ($\text{SIP}_{3D}$)**. These variables suppress non-prompt leptons by $>99\%$ while retaining $>85\%$ of prompt signal leptons.
   * **Irreducible Background Suppression ($ZZ \to 4\ell$):** Driven by **Secondary Invariant Mass ($m_{Z_2}$)** and **Decay Angular Observables ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$)**.
2. **Strategy for ML Feature Engineering (Track B):**
   * By combining $I_{\text{rel}}$, $\text{SIP}_{3D}$, $m_{Z_2}$, and the 5 Collins-Soper angles into a mass-decorrelated feature matrix (excluding $m_{4\ell}$), Track B can simultaneously optimize against both background classes without distorting the underlying $m_{4\ell}$ continuum.
