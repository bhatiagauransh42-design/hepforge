# HEPForge Phase 3 — Machine Learning Feature Leakage & Integrity Audit

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-LEAK`  
**Status:** Completed / Mandatory Policy  
**Scope:** Prevention of Information Leakage, Class-Label Cheating & Mass Sculpting  

---

## 1. Audit Framework & Guiding Principles

In high-energy physics applications of machine learning, **information leakage** occurs when a feature directly or indirectly encodes the Monte Carlo truth label ($y \in \{0, 1\}$) or simulation sample origin, leading to artificially inflated classification metrics that fail catastrophically on experimental collision data.

Every candidate variable intended for Phase 10–12 feature engineering is audited against eight strict leakage categories:

```
+---------------------------------------------------------------------------------------------------+
| EIGHT-TIER LEAKAGE PREVENTION FILTER                                                              |
+---+------------------------------------+----------------------------------------------------------+
| 1 | Truth-Level Generator Quantities   | GenHiggs mass, true decay channels, gen-vertex matching  |
| 2 | Dataset & File Identifiers         | File paths, sample tags, run-number indices              |
| 3 | Event Normalization Weights        | Generator weights, cross section scale factors           |
| 4 | Post-Selection Outcome Flags       | Final classification bits, unblinded signal tags         |
| 5 | Target-Derived Meta-Variables      | S/B ratios, prior probabilities, purity labels           |
| 6 | Simulation-Specific Artifacts      | Generator-specific tuning parameters, unphysical tags    |
| 7 | Data-Unavailable Observables       | Quantities missing or uncalibrated in real data          |
| 8 | Collinear Invariant Mass ($m_{4\ell}$)| Direct resonant mass leading to background mass sculpting|
+---+------------------------------------+----------------------------------------------------------+
```

---

## 2. Feature Leakage Audit Register

| Variable / Observable | Category Evaluated | Audit Finding | Verdict | Methodological Remediation |
| :--- | :--- | :--- | :--- | :--- |
| `mc_weight` / `ScaleFactor` | 3. Normalization Weights | Event weights directly identify the MC generator cross section. If included, classifier achieves 100% training accuracy purely by thresholding the weight. | **STRICTLY PROHIBITED** | Excluded from the feature matrix $\mathbf{X}$. Used only as sample weights during loss function evaluation or likelihood fitting. |
| `genHiggs_pt` / `genHiggs_mass` | 1. Truth-Level Quantities | True generator-level kinematics. Absent in collision data. | **STRICTLY PROHIBITED** | Purged from all feature pipelines. |
| `dataset_id` / `source_file` | 2. Sample Identifiers | Encodes sample origin. | **STRICTLY PROHIBITED** | Purged from all feature pipelines. |
| `mass4l` ($m_{4\ell}$) | 8. Collinear Resonance Mass | Primary resonant observable ($m_H = 125\text{ GeV}$). If included, ML models learn to cut tightly on $125\text{ GeV}$, producing an artificial resonant bump in background sidebands (mass sculpting). | **PROHIBITED FROM ML FEATURES** | Excluded from the input feature matrix $\mathbf{X}$. Reserved exclusively as the continuous observable for the Stage 6 profile likelihood fit. |
| `mZa` ($m_{Z_1}$) | Physics Observable | Invariant mass of primary $Z$ candidate ($m_{Z_1} \approx 91.2\text{ GeV}$). | **APPROVED** | Symmetrically present in both signal and $ZZ$ background; does not reveal label. |
| `mZb` ($m_{Z_2}$) | Physics Observable | Invariant mass of secondary $Z$ candidate. Moderately correlated with $m_{4\ell}$ ($r=0.68$). | **CONDITIONALLY APPROVED** | Must be monitored for mass sculpting in background sidebands; apply feature regularization or adversarial training if sculpting is detected. |
| `RM_RelPFIso` / `e_RelPFIso` | Physics Observable | Relative Particle Flow isolation ($I_{\text{rel}}$). | **APPROVED** | Genuine detector observable present in both Data and MC; uncorrelated with $m_{4\ell}$ ($r=-0.15$). |
| `SIP3d_mu` / `SIP3d_e` | Physics Observable | 3D impact parameter significance ($\text{SIP}_{3D}$). | **APPROVED** | Reconstructed track significance; uncorrelated with $m_{4\ell}$ ($r=-0.06$). |
| $\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$ | Physics Observable | 5 Collins-Soper / helicity decay angles. | **APPROVED (OPTIMAL ML FEATURES)** | Derived purely from 4-momenta; completely decorrelated from resonant mass ($r \approx 0.00\text{--}0.02$). |
| `channel` (1, 2, 3) | Categorical Flag | Identifies final state lepton flavor composition ($4\mu, 4e, 2e2\mu$). | **APPROVED** | Symmetrically present in all datasets. |

---

## 3. Enforcement Policy for Phase 10–12

1. **Automated Feature Sanitization Pipeline:** Prior to any training in Phase 11, the feature matrix $\mathbf{X}_{\text{train}}$ will pass through an automated assertion check that verifies the absence of `FEAT-D01` through `FEAT-D04`.
2. **Mass-Decorrelation Audit:** All trained classifiers will undergo a sideband Kolmogorov-Smirnov test on background-only simulation to confirm that score thresholding does not alter the shape of the background $m_{4\ell}$ distribution ($p_{\text{KS}} > 0.05$).
