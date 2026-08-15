# HEPForge Phase 4 — Reconstructed Feature Catalogue

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-CAT`  
**Status:** Completed / Baseline Reference  
**Scope:** Reconstructed Feature Definitions, Units, Systematic Sensitivity & ML Safety  

---

## 1. Feature Taxonomy & Pipeline Lineage

This catalogue defines all physical features produced by the Phase 4 reconstruction pipeline, indexed by their mathematical formulation, physical meaning, data/MC availability, systematic triggers, and machine learning safety classification:

```
+---------------------------------------------------------------------------------------------------+
| TIER 1: APPROVED MASS-DECORRELATED ML FEATURES (Track B Input Matrix X)                            |
| (Isolation, impact parameters, Collins-Soper angles, normalized kinematics, channel tags)         |
+---------------------------------------------------------------------------------------------------+
                                                  |
+---------------------------------------------------------------------------------------------------+
| TIER 2: CONDITIONALLY APPROVED FEATURES (Requiring Decorrelation Audit)                           |
| (Subsystem masses m_Z1, m_Z2, transverse momentum pT_4l)                                          |
+---------------------------------------------------------------------------------------------------+
                                                  |
+---------------------------------------------------------------------------------------------------+
| TIER 3: STRICTLY QUARANTINED FEATURES (Prohibited from ML Feature Space)                           |
| (Resonant mass m_4l, Monte Carlo generator truth, event weights, sample IDs)                      |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Tier 1: Approved Mass-Decorrelated ML Features

| Feature ID | Mathematical Definition | Units | Physical Interpretation | Data & MC Availability | Systematic Trigger | ML Safety Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `REC-FEAT-01` | $I_{\text{rel}}^{\ell_1..\ell_4} = \frac{\sum p_T^{\text{PF, ch}} + \max(0, \sum E_T^{\text{neu}} + \sum E_T^{\gamma} - 0.5 p_T^{\text{PU}})}{p_T^{\ell}}$ | Dimensionless | Particle Flow relative isolation in $\Delta R < 0.4$ cone for each sorted lepton. | Present in all samples ($0\%$ missing) | Pileup & Jet Energy Scale ($\pm 2.0\%$) | **APPROVED (Core ML Feature)** |
| `REC-FEAT-02` | $\text{SIP}_{3D}^{\ell_1..\ell_4} = \frac{|d_{3D}|}{\sigma_{3D}}$ | Dimensionless | 3D impact parameter significance relative to primary vertex. | Present in all samples | Tracker misalignment & vertex resolution | **APPROVED (Core ML Feature)** |
| `REC-FEAT-03` | $\cos\theta^* = \tanh(y_{4\ell})$ (in CS frame) | Dimensionless | Polar production angle of $Z_1$ in Collins-Soper center-of-mass frame. | Computed from 4-vectors | Parton Distribution Function (PDF) shape | **APPROVED (Optimal Angular Feature)** |
| `REC-FEAT-04` | $\Phi = \arccos\left(\frac{(\mathbf{p}_{Z_1} \times \mathbf{p}_{\ell_1}) \cdot (\mathbf{p}_{Z_2} \times \mathbf{p}_{\ell_3})}{|\dots|}\right)$ | Radians | Azimuthal angle between $Z_1$ and $Z_2$ decay planes. | Computed from 4-vectors | Negligible instrumental systematic | **APPROVED (Optimal Angular Feature)** |
| `REC-FEAT-05` | $\cos\theta_1 = \frac{p_{z, \ell_1^-}^{(Z_1)}}{|\mathbf{p}_{\ell_1^-}^{(Z_1)}|}$ | Dimensionless | Helicity polar decay angle of negative lepton in $Z_1$ rest frame. | Computed from 4-vectors | Lepton angular resolution ($<0.1\%$) | **APPROVED (Optimal Angular Feature)** |
| `REC-FEAT-06` | $\cos\theta_2 = \frac{p_{z, \ell_2^-}^{(Z_2)}}{|\mathbf{p}_{\ell_2^-}^{(Z_2)}|}$ | Dimensionless | Helicity polar decay angle of negative lepton in $Z_2$ rest frame. | Computed from 4-vectors | Lepton angular resolution ($<0.1\%$) | **APPROVED (Optimal Angular Feature)** |
| `REC-FEAT-07` | $\Phi_1$ | Radians | Azimuthal angle between $Z_1$ decay plane and beam production plane. | Computed from 4-vectors | Negligible instrumental systematic | **APPROVED (Optimal Angular Feature)** |
| `REC-FEAT-08` | $\Delta R(\ell_i, \ell_j) = \sqrt{(\Delta\eta)^2 + (\Delta\phi)^2}$ | Dimensionless | Spatial angular separation between constituent lepton pairs. | Computed from $(\eta, \phi)$ | Angular tracking resolution | **APPROVED** |
| `REC-FEAT-09` | `channel` $\in \{1: 4\mu, 2: 4e, 3: 2e2\mu\}$ | Categorical | Final-state decay channel flavor composition. | Exact discrete tag | None (zero ambiguity) | **APPROVED (Conditioning Tag)** |

---

## 3. Tier 2: Conditionally Approved Features

| Feature ID | Mathematical Definition | Units | Physical Interpretation | Systematic Trigger | ML Safety Condition |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `REC-FEAT-10` | $m_{Z_2} = \sqrt{(p_{\ell_3} + p_{\ell_4})^2}$ | $\text{GeV}$ | Invariant mass of secondary off-shell $Z_2$ candidate. | Lepton momentum/energy scale | **Conditionally Approved:** Strongly correlated with $m_{4\ell}$ ($r=0.68$). Must be validated for zero mass sculpting via sideband KS tests. |
| `REC-FEAT-11` | $m_{Z_1} = \sqrt{(p_{\ell_1} + p_{\ell_2})^2}$ | $\text{GeV}$ | Invariant mass of primary on-shell $Z_1$ candidate. | Lepton momentum/energy scale | **Conditionally Approved:** Monitored for mass sculpting. |
| `REC-FEAT-12` | $p_T^{4\ell} = \sqrt{(\sum p_x)^2 + (\sum p_y)^2}$ | $\text{GeV}$ | Transverse momentum of reconstructed 4-lepton system. | Jet recoil & ISR modeling ($\pm 3.0\%$) | **Conditionally Approved:** Moderate correlation with $m_{4\ell}$ ($r=0.35$). |

---

## 4. Tier 3: Strictly Quarantined Features (Excluded from ML)

| Feature ID | Feature Name | Mathematical / Data Origin | Physical Role in HEPForge | Failure Mode if Used in ML | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `REC-FEAT-13` | $m_{4\ell}$ (Four-Lepton Mass) | $m_{4\ell} = \sqrt{(\sum p_i)^2}$ | Continuous test statistic for Level 3 Profile Likelihood Fit. | **Mass Sculpting:** Model learns $125\text{ GeV}$ and creates an artificial signal peak in background sidebands. | **STRICTLY PROHIBITED FROM ML TRAINING** |
| `REC-FEAT-14` | `GenParticles` / Truth IDs | Monte Carlo event generator truth records. | Offline resolution benchmarking and truth matching. | **Class-Label Cheating:** Direct leakage of simulation ground truth. | **STRICTLY PROHIBITED** |
| `REC-FEAT-15` | `mc_weight` / Cross Section | Normalization scale factors in ROOT headers. | Event weights during likelihood maximization. | **Sample Identity Leakage:** Weight directly reveals generator process. | **STRICTLY PROHIBITED** |
