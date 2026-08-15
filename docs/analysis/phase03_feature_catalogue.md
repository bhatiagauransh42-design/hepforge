# HEPForge Phase 3 — Candidate Feature Catalogue

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-FEAT`  
**Status:** Completed / Baseline Defined  
**Scope:** Categorized Feature Matrix for Machine Learning Investigation (Phase 10–12)  

---

## 1. Feature Taxonomy

Features are partitioned into four distinct categories based on their physical abstraction and potential methodological risk:

```
+---------------------------------------------------------------------------------------------------+
| CATEGORY A: DIRECT PHYSICS OBSERVABLES                                                            |
| (Individual lepton kinematics, charges, track reconstruction observables)                         |
+---------------------------------------------------------------------------------------------------+
                                                  |
+---------------------------------------------------------------------------------------------------+
| CATEGORY B: RECONSTRUCTED INTERMEDIATE PHYSICS OBSERVABLES                                        |
| (Z1, Z2 subsystem invariant masses, relative isolation, 3D impact parameters, helicity angles)   |
+---------------------------------------------------------------------------------------------------+
                                                  |
+---------------------------------------------------------------------------------------------------+
| CATEGORY C: EVENT-LEVEL TOPOLOGY OBSERVABLES                                                      |
| (Total lepton multiplicities, 4-lepton transverse momentum, rapidity, channel category tags)      |
+---------------------------------------------------------------------------------------------------+
                                                  |
+---------------------------------------------------------------------------------------------------+
| CATEGORY D: POTENTIALLY DANGEROUS / EXCLUDED VARIABLES                                            |
| (Resonant m4l mass, MC generator truth, event weights, post-selection classification flags)       |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Category A: Direct Physics Observables

| Feature ID | Feature Name | Physical Interpretation | Target Background Discriminated | Data / MC Availability | Correlation Profile | ML Readiness |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `FEAT-A01` | $p_T^{\ell_1}$ (Leading Lepton $p_T$) | Highest transverse momentum among four leptons. | Low-$p_T$ QCD/fake leptons | Present in both | Correlated with $m_{4\ell}$ ($r=0.64$) | **Approved** (with scaling) |
| `FEAT-A02` | $p_T^{\ell_2}$ (Subleading Lepton $p_T$) | Second highest lepton $p_T$. | $Z+\text{jets}$ | Present in both | Correlated with $m_{4\ell}$ ($r=0.55$) | **Approved** |
| `FEAT-A03` | $p_T^{\ell_3}$ (Third Lepton $p_T$) | Third highest lepton $p_T$. | Off-shell $Z^*$ threshold | Present in both | Correlated with $m_{Z_2}$ ($r=0.58$) | **Approved** |
| `FEAT-A04` | $p_T^{\ell_4}$ (Trailing Lepton $p_T$) | Lowest lepton $p_T$. | Rejects soft hadron fakes | Present in both | Correlated with $m_{Z_2}$ ($r=0.52$) | **Approved** |
| `FEAT-A05` | $\eta^{\ell_1..\ell_4}$ (Pseudorapidity) | Spatial angular distribution along beam axis. | Detector acceptance checks | Present in both | Uncorrelated with mass ($r \approx 0$) | **Approved** |
| `FEAT-A06` | $\Delta R(\ell_i, \ell_j)$ | Spatial angular separation $\sqrt{(\Delta\eta)^2+(\Delta\phi)^2}$. | Rejects collinear conversion fakes | Present in both | Moderate correlation with $p_T$ | **Approved** |

---

## 3. Category B: Reconstructed Intermediate Physics Observables

| Feature ID | Feature Name | Physical Interpretation | Target Background Discriminated | Data / MC Availability | Correlation Profile | ML Readiness |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `FEAT-B01` | $I_{\text{rel}}^{\ell_1..\ell_4}$ (Relative Isolation) | Particle-flow hadronic energy sum around each lepton cone ($\Delta R < 0.4$). | **Primary discriminant vs $Z+\text{jets}, t\bar{t}$** | Present in both | Strongly correlated with $\text{SIP}_{3D}$ ($r=0.45$) | **HIGH PRIORITY (Core ML Feature)** |
| `FEAT-B02` | $\text{SIP}_{3D}^{\ell_1..\ell_4}$ (3D Impact Parameter) | 3D track distance to primary vertex divided by uncertainty ($|d_{3D}|/\sigma_{3D}$). | **Primary discriminant vs $b$-hadron decays ($t\bar{t}, Z+b\bar{b}$)** | Present in both | Uncorrelated with kinematics ($r \approx 0$) | **HIGH PRIORITY (Core ML Feature)** |
| `FEAT-B03` | $m_{Z_1}$ ($Z_1$ Invariant Mass) | Invariant mass of on-shell lepton pair. | Non-resonant $t\bar{t}$, QCD | Present in both | Narrow peak at $91.2\text{ GeV}$ | **Approved** |
| `FEAT-B04` | $m_{Z_2}$ ($Z_2$ Invariant Mass) | Invariant mass of secondary off-shell pair. | **Primary discriminant vs continuum $ZZ \to 4\ell$** | Present in both | Strongly correlated with $m_{4\ell}$ ($r=0.68$) | **Approved with Mass Decorrelation** |
| `FEAT-B05` | $\cos\theta^*$ (Production Angle) | Polar angle of $Z_1$ in the $4\ell$ center-of-mass frame (Collins-Soper). | **Discriminates spin-0 Higgs from spin-1/2 $q\bar{q} \to ZZ$** | Present in both | Completely uncorrelated with mass ($r=0.02$) | **HIGH PRIORITY (Core Angular ML Feature)** |
| `FEAT-B06` | $\Phi, \Phi_1$ (Azimuthal Angles) | Angles between the $Z_1/Z_2$ decay planes. | Scalar $CP$-even decay parity | Present in both | Uncorrelated with mass ($r \approx 0$) | **HIGH PRIORITY (Core Angular ML Feature)** |
| `FEAT-B07` | $\cos\theta_1, \cos\theta_2$ (Helicity Angles) | Polar decay angles of leptons in their respective $Z$ rest frames. | Longitudinal vs transverse $Z$ polarization | Present in both | Uncorrelated with mass ($r \approx 0$) | **HIGH PRIORITY (Core Angular ML Feature)** |

---

## 4. Category C: Event-Level Topology Observables

| Feature ID | Feature Name | Physical Interpretation | Target Background Discriminated | Data / MC Availability | Correlation Profile | ML Readiness |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `FEAT-C01` | $p_T^{4\ell}$ (4-Lepton $p_T$) | Transverse momentum of the $4\ell$ system (Higgs recoil against initial state radiation). | Rejects non-prompt fakes | Present in both | Moderately correlated with $m_{4\ell}$ ($r=0.35$) | **Approved** |
| `FEAT-C02` | $y_{4\ell}$ (4-Lepton Rapidity) | Longitudinal rapidity of the resonance. | Production phase space | Present in both | Uncorrelated with mass | **Approved** |
| `FEAT-C03` | `channel` (Flavour Identifier) | Category tag ($1: 4\mu, 2: 4e, 3: 2e2\mu$). | Conditions model on detector resolution | Present in both | Discrete categorical | **Approved (One-Hot / Conditioning)** |

---

## 5. Category D: Dangerous / Excluded Variables (Leakage & Sculpting)

| Feature ID | Feature Name | Reason for Exclusion | Failure Mode if Included | Status in HEPForge |
| :--- | :--- | :--- | :--- | :--- |
| `FEAT-D01` | $m_{4\ell}$ (Resonant Invariant Mass) | Primary test statistic for Level 3 likelihood fit. | **Mass Sculpting:** Model memorizes $125\text{ GeV}$ and creates an artificial bump in background sidebands. | **STRICTLY EXCLUDED FROM ML TRAINING** |
| `FEAT-D02` | Generator Truth / `GenParticles` | Contains true Monte Carlo particle IDs and decay vertices. | **Total Information Leakage:** Model achieves 100% artificial accuracy on simulation but fails on data. | **STRICTLY EXCLUDED** |
| `FEAT-D03` | Event Weights / Cross Section Scales | Normalization scale factors assigned to MC files. | **Label Leakage:** Weights directly encode the dataset origin ($w_{\text{sig}} \ne w_{\text{bkg}}$). | **STRICTLY EXCLUDED FROM TRAINING FEATURES** |
| `FEAT-D04` | Run / Luminosity Section Numbers | Collision run numbers. | **Overfitting to Detector Drift:** Model memorizes specific runs rather than electroweak physics. | **STRICTLY EXCLUDED** |
