# HEPForge — Phase 1 Final Report

**Project Title:** HEPForge: An Independent Investigation of Machine-Learning-Assisted Event Selection in the $H \to ZZ^{(*)} \to 4\ell$ Channel Using CMS Open Data  
**Phase:** 01 — Research Definition, Hypotheses & Experimental Design  
**Document ID:** `DOC-REP-01-FINAL`  
**Status:** Completed & Approved  
**Date:** August 2026  
**Author:** Scientific Research Lead, HEPForge  

---

## 1. Executive Summary

Phase 1 of HEPForge establishes the formal scientific research foundation, hypotheses, experimental design, risk management framework, decision logic, and phase-dependency architecture for the entire project. 

The central mission of HEPForge is to conduct a rigorous, independent, and scientifically neutral comparative analysis evaluating whether supervised machine learning (ML) event selection techniques can enhance the expected statistical physics sensitivity of a Higgs boson analysis in the "golden" four-lepton channel ($H \to ZZ^* \to 4\ell$, where $\ell \in \{e, \mu\}$) using publicly available CMS Open Data, relative to a conventional physics-motivated cut-based selection baseline.

In accordance with strict research principles, Phase 1 is exclusively a research-definition phase. No large-scale data processing, ML model training, or statistical fits have been executed, and no experimental results or numerical counts have been fabricated. All foundational assumptions requiring empirical confirmation on open datasets have been explicitly cataloged and assigned to future verification phases.

---

## 2. Research Motivation

The standard paradigm for event selection in high-energy collider physics has historically relied on rectangular cuts applied to physically intuitive kinematic, isolation, and vertex variables. While effective and highly transparent, cut-based selections evaluate variables independently or in simple combinations, potentially overlooking subtle non-linear multidimensional correlations.

Supervised machine learning algorithms (such as Boosted Decision Trees and Deep Neural Networks) offer powerful mechanisms to exploit multidimensional feature spaces. However, the application of ML in experimental physics presents distinct challenges:
* Classifiers optimizing generic loss functions (e.g., cross-entropy) may optimize classification accuracy at the expense of distorting continuous physical observables, such as the four-lepton invariant mass ($m_{4\ell}$).
* Highly parameterized models may be vulnerable to detector mismodeling or theoretical systematic uncertainties, eroding apparent statistical gains when profiled in a full likelihood fit.
* Comparisons in the literature often suffer from unequal pre-processing or asymmetric treatment of systematic uncertainties between classical and ML pipelines.

HEPForge was established to provide an open, transparent, and methodologically controlled test of this comparison from first principles.

---

## 3. Scientific Context

### 3.1 The $H \to ZZ^{(*)} \to 4\ell$ Decay Channel
The Standard Model Higgs boson ($m_H \approx 125\text{ GeV}$) decays to four leptons via intermediate neutral gauge bosons:

$$pp \to H + X \to ZZ^{(*)} + X \to 4\ell + X \quad (\ell \in \{e, \mu\})$$

Yielding three distinct final state topologies:
* **$4\mu$ channel:** $\mu^+\mu^-\mu^+\mu^-$
* **$4e$ channel:** $e^+e^-e^+e^-$
* **$2e2\mu$ channel:** $e^+e^-\mu^+\mu^-$ / $\mu^+\mu^-e^+e^-$

Because $m_H < 2 m_Z$, one of the intermediate $Z$ bosons is produced on-shell ($m_{Z_1} \approx m_Z = 91.2\text{ GeV}$) while the second is off-shell ($m_{Z_2} < m_Z - m_{Z_1} \approx 34\text{ GeV}$).

### 3.2 Signal vs Background Discrimination
The signal must be separated from two primary background classes:
1. **Irreducible $q\bar{q} / gg \to ZZ^{(*)} \to 4\ell$ Background:** Genuine non-resonant production of four prompt, isolated leptons.
2. **Reducible Backgrounds ($Z + \text{jets}, t\bar{t}, WZ + \text{jets}$):** Events containing non-prompt leptons or misidentified hadronic jets with secondary vertices and significant surrounding track/calorimeter energy.

---

## 4. Primary Research Question

The formal central research question of HEPForge is:

> **"Can machine-learning-assisted event selection improve the statistical sensitivity of an independent Higgs boson analysis in the $H \to ZZ^{(*)} \to 4\ell$ channel using CMS Open Data, compared with a conventional physics-motivated cut-based analysis?"**

### PICOS Specification
* **Population ($P$):** Proton-proton collision events and corresponding Monte Carlo simulations available via CMS Open Data releases.
* **Intervention ($I$):** Machine-learning-assisted event selection (multivariate classification models thresholded for optimal significance).
* **Comparator ($C$):** Conventional physics-motivated sequential cut-based selection.
* **Outcome ($O$):** Expected statistical sensitivity of the analysis (profile-likelihood significance $Z_\sigma$, signal strength modifier precision $\sigma(\hat{\mu})$).
* **Study Design ($S$):** Symmetrical dual-track comparative analysis.

---

## 5. Secondary Research Questions

Ten secondary research questions structure the investigation:
* **RQ1 (Dataset Information):** What physical and statistical information is contained in the selected CMS dataset?
* **RQ2 (Candidate Reconstruction):** How effectively can four-lepton Higgs candidates be reconstructed?
* **RQ3 (Background Mix):** Which background processes dominate the selected sample across kinematic regimes?
* **RQ4 (Cut-Based Baseline):** How effective is conventional cut-based selection?
* **RQ5 (Feature Salience):** Which event-level observables contain the most signal/background information?
* **RQ6 (ML Classification):** Can supervised ML improve candidate signal/background discrimination?
* **RQ7 (ML Interpretability):** Which physical observables drive ML predictions?
* **RQ8 (Physics Sensitivity Translation):** Does improved classification translate into improved expected statistical sensitivity?
* **RQ9 (Systematic Resilience):** Does any observed ML improvement survive systematic and methodological variations?
* **RQ10 (Reproducibility & Robustness):** Are the final conclusions reproducible and robust across seeds, splits, and frameworks?

---

## 6. Research Hypotheses

### Primary Hypotheses:
* **Null Hypothesis ($\mathcal{H}_0$):**  
  $\mathcal{S}_{\text{ML}} \le \mathcal{S}_{\text{Classical}}$ — ML-assisted event selection does not provide a statistically meaningful improvement in expected Higgs-analysis sensitivity compared with the conventional cut-based baseline.
* **Alternative Hypothesis ($\mathcal{H}_1$):**  
  $\mathcal{S}_{\text{ML}} > \mathcal{S}_{\text{Classical}}$ — ML-assisted event selection provides a statistically meaningful improvement in expected Higgs-analysis sensitivity compared with the conventional cut-based baseline.

### Secondary Hypotheses:
* **$\mathcal{H}_2$:** ML can improve candidate-level signal/background discrimination (ROC-AUC / PR-AUC).
* **$\mathcal{H}_3$:** Important ML features correspond to physically meaningful event properties.
* **$\mathcal{H}_4$:** Observed ML improvements remain qualitatively stable under reasonable methodological and systematic variations.
* **$\mathcal{H}_5$:** Improved classification performance can translate into improved expected physics sensitivity.

**Critical Principle:** $\mathcal{H}_2$ and $\mathcal{H}_5$ are strictly decoupled. A model may improve candidate classification while failing to enhance final physics sensitivity.

---

## 7. Experimental Design

HEPForge implements a symmetrical dual-track architecture sharing identical upstream preprocessing and downstream statistical inference engines:

```
[CMS Open Data & MC] --> [Calibration & Pre-Selection] 
                              |
       +----------------------+----------------------+
       |                                             |
       v                                             v
[Track A: Classical Cuts]                  [Track B: ML Classifier]
       |                                             |
       +----------------------+----------------------+
                              |
                              v
                  [Selected 4l Event Samples]
                              |
                              v
          [Profile Likelihood Ratio Statistical Engine]
                              |
                              v
          [Comparative Sensitivity (Stat-Only & Stat+Syst)]
```

---

## 8. Classical Baseline (Track A)

Track A reproduces standard CMS/ATLAS selection topology:
* Lepton acceptance ($p_T > 20, 10, 5\text{--}7\text{ GeV}$, $|\eta| < 2.4\text{--}2.5$).
* Resonant pairing ($40 < m_{Z_1} < 120\text{ GeV}$, $12 < m_{Z_2} < 120\text{ GeV}$).
* Isolation ($I_{\text{rel}} < 0.35\text{--}0.40$) and vertex displacement constraints ($\text{SIP}_{3D} < 4.0$).
* Signal region: $118 < m_{4\ell} < 130\text{ GeV}$.

---

## 9. Machine Learning Investigation (Track B)

Track B extracts physics variables from pre-selected candidates and trains multivariate classifiers (BDTs, Neural Networks):
* Feature space: lepton kinematics, $Z$ pair dynamics, 5 angular decay observables ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$), isolation, and impact parameters.
* Mass decorrelation: Exclude $m_{4\ell}$ from training features to prevent background mass sculpting.
* Decision threshold: Optimized directly on expected significance $S/\sqrt{S+B}$ rather than default $0.5$.

---

## 10. Evaluation Framework (5-Level Hierarchy)

The evaluation of results is structured into five interdependent tiers:
* **Level 1 (ML Discrimination):** ROC-AUC, PR-AUC, signal efficiency vs background rejection curves.
* **Level 2 (Physics Separation):** Signal-to-Background ratio ($S/B$), event yields, mass sideband smoothness.
* **Level 3 (Expected Physics Sensitivity — Primary Metric):** Expected significance ($Z_\sigma$), signal strength precision ($\sigma(\hat{\mu})$).
* **Level 4 (Robustness & Stability):** Cross-validation variance, seed dependence, stability under $\pm 1\sigma, \pm 2\sigma$ systematic variations.
* **Level 5 (Interpretability):** SHAP feature attribution, permutation importances, physical validation of decision boundaries.

---

## 11. Research Variables

* **Independent Variables:** Lepton kinematics ($p_T, \eta, \phi$), $Z_1/Z_2$ properties, angular observables, isolation metrics, selection strategy (Cut-based vs ML), classifier architecture.
* **Dependent Variables:** ROC-AUC, $S/B$, expected significance $Z$, signal strength error $\sigma(\hat{\mu})$, systematic sensitivity shift $\Delta Z_{\text{syst}}$.
* **Control Variables:** Input datasets, object calibration, pre-selection filters, mass search window, profile likelihood construction.

---

## 12. Assumptions Register

The following research assumptions have been cataloged with mandatory verification requirements:
* `ASSUMP-01`: CMS Open Data contains sufficient four-lepton events and MC samples. (`REQUIRES VERIFICATION` in Phase 3)
* `ASSUMP-02`: Monte Carlo simulations accurately model physics distributions within systematic bounds. (`REQUIRES VERIFICATION` in Phase 4/6)
* `ASSUMP-03`: Lepton isolation and $\text{SIP}_{3D}$ variables are present or constructible without detector artifacts. (`REQUIRES VERIFICATION` in Phase 3/5)
* `ASSUMP-04`: Background mass shapes can be reliably modeled via simulation or parametric functions. (`REQUIRES VERIFICATION` in Phase 6/8)
* `ASSUMP-05`: Asymptotic profile likelihood formulas are valid for expected significance calculations. (`REQUIRES VERIFICATION` in Phase 9)

---

## 13. Limitations & Research Boundaries

* **Independent Academic Study:** HEPForge is not an official CMS measurement, nor does it represent the CMS Collaboration or CERN.
* **No New Discovery Claims:** The project focuses strictly on methodology benchmarking; no physical discovery claims are made.
* **Open Data Constraints:** The study is bounded by publicly released data formats, triggers, and detector condition tables.

---

## 14. Risk Register Summary

Major identified risks and proactive mitigations:
* **Dataset Risk (`RSK-DATA-01`):** Missing branches mitigated by schema inspection in Phase 3 and proxy variable definition.
* **Mass Sculpting (`RSK-ML-02`):** Mitigated by mass-agnostic feature training and sideband Kolmogorov-Smirnov smoothness testing.
* **Systematic Collapse (`RSK-STAT-01`):** Mitigated by integrating nuisance parameters directly into profile likelihood fits in Phase 9 and Phase 14.
* **Overfitting (`RSK-ML-03`):** Mitigated by regularized BDTs/NNs and strict $K$-fold stratified partitioning.
* **Selection Bias (`RSK-STAT-02`):** Mitigated by blinding signal region data during tuning and threshold optimization.

---

## 15. Falsification Criteria

The Alternative Hypothesis $\mathcal{H}_1$ is considered falsified if:
1. $Z_{\text{ML}} \le Z_{\text{Classical}}$ in the statistical-only likelihood fit.
2. $\Delta Z_{\text{stat+syst}} \le 0$ when systematic uncertainties are profiled.
3. The ML selection sculpts an unphysical peak in the background $m_{4\ell}$ spectrum.
4. The ML model fails physical interpretability audits by relying on unphysical artifacts.

---

## 16. Decision Framework

The project follows a strict branching logic:
* If the classical baseline is successfully reproduced $\to$ proceed to feature extraction and ML.
* If ML improves classification $\to$ test whether it improves physics sensitivity.
* If ML improves sensitivity $\to$ test robustness against systematic uncertainties.
* If ML does not improve sensitivity $\to$ analyze and document the limiting factors (mass sculpting, feature redundancy, or systematic penalty).
* **Scientific Neutrality:** All seven possible outcomes (from major ML gain to classical superiority) are recognized as valid scientific results.

---

## 17. Dependencies on Later Phases

```
Phase 1 (Research Question & Design)
  └──> Phase 2 (Physics Foundation: Lagrangian, Kinematics, Cross-sections)
        └──> Phase 3 (Dataset Investigation: Schema Validation, Open Data Ingestion)
              └──> Phase 4 (Exploratory Data Analysis: Data/MC Benchmarks)
                    └──> Phase 5 (Object Reconstruction & Calibration)
                          └──> Phase 6 (Background Characterization)
                                └──> Phase 7 (Classical Cut Baseline)
                                      └──> Phase 8 (Higgs Spectrum Modeling)
                                            └──> Phase 9 (Statistical Inference Engine)
                                                  └──> Phase 10 (Feature Engineering)
                                                        └──> Phase 11 (ML Classification)
                                                              └──> Phase 12 (Interpretability)
                                                                    └──> Phase 13 (Classical vs ML Comparison)
                                                                          └──> Phase 14 (Systematics Profiling)
                                                                                └──> Phase 15 (Robustness & Stability)
                                                                                      └──> Phase 16 (Advanced Extensions)
                                                                                            └──> Phase 17 (Scientific Synthesis)
```

---

## 18. Phase 1 Conclusions

Phase 1 has successfully formulated the research question, formalized testable hypotheses ($\mathcal{H}_0\text{--}\mathcal{H}_5$), established a controlled dual-track experimental architecture, defined a 5-level evaluation hierarchy, created comprehensive risk and assumption registers, and mapped out the 17-phase execution roadmap. 

All criteria required by the Phase 1 Definition of Done are satisfied.

---

## 19. Phase 2 Requirements & Prerequisites

To initiate Phase 2 ("Physics Foundation & Theoretical Modeling"), the following prerequisites are identified:
1. Complete mathematical formulation of the Standard Model Higgs Lagrangian ($gg\text{F}$, $\text{VBF}$, $VH$, $t\bar{t}H$ production and $H \to ZZ^* \to 4\ell$ decay).
2. Derivation of 4-body kinematics and 5 helicity/production decay angles in the Collins-Soper frame.
3. Compilation of reference Standard Model cross sections, branching fractions, and decay widths at $\sqrt{s} = 7, 8, 13\text{ TeV}$.
4. Theoretical characterization of the continuum $q\bar{q} \to ZZ$ and $gg \to ZZ$ matrix elements and reducible background mechanisms.
