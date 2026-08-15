# HEPForge — Master Scientific Research Charter

**Project Title:** HEPForge: An Independent Investigation of Machine-Learning-Assisted Event Selection in the $H \to ZZ^{(*)} \to 4\ell$ Channel Using CMS Open Data  
**Document ID:** `CHARTER-HEPFORGE-01`  
**Governing Phase:** Phase 1 (Research Definition) through Phase 17 (Synthesis)  
**Status:** Approved Master Baseline  
**Authority:** Scientific Research Lead, HEPForge  

---

## 1. Research Problem

In experimental particle physics at the Large Hadron Collider (LHC), the discovery and characterization of the Higgs boson ($H \to ZZ^{(*)} \to 4\ell$) relies on isolating rare four-lepton events ($\ell \in \{e, \mu\}$) from overwhelming QCD, electroweak, and heavy-flavour backgrounds. The four-lepton final state is characterized by high mass resolution ($\approx 1\text{--}2\%$) and low background rates, but very small event yields ($\mathcal{B} \approx 1.25 \times 10^{-4}$).

While modern supervised machine learning (ML) techniques are widely studied for candidate event classification in high-energy physics, it remains an open scientific question whether ML classifiers provide a genuine, statistically robust improvement in overall physics sensitivity (e.g., expected discovery significance, signal strength precision) when compared against well-optimized, physics-motivated cut-based selections under realistic systematic uncertainties and data limitations.

---

## 2. Research Gap

Existing literature often evaluates machine learning models purely using standard computer vision or machine learning metrics, such as ROC-AUC, Precision-Recall AUC, or raw binary classification accuracy. 

However, in collider physics:
1. **ML Metrics $\ne$ Physics Sensitivity:** An ML model can achieve high ROC-AUC while simultaneously sculpting background invariant mass distributions or introducing severe systematic vulnerabilities, resulting in zero net gain (or even a loss) in the final profile-likelihood statistical significance.
2. **Lack of Symmetrical Benchmarks:** Many studies do not maintain strict end-to-end experimental controls (identical calibration, identical pre-selection, identical likelihood machinery) between classical cut-based and ML-assisted selections.
3. **Open Science Transparency:** Proprietary collaboration frameworks often obscure low-level feature interactions. A transparent, end-to-end comparative study on publicly available CMS Open Data provides a crucial benchmark for the broader scientific community.

---

## 3. Primary Research Question

> **"Can machine-learning-assisted event selection improve the statistical sensitivity of an independent Higgs boson analysis in the $H \to ZZ^{(*)} \to 4\ell$ channel using CMS Open Data, compared with a conventional physics-motivated cut-based analysis?"**

---

## 4. Formal Hypotheses

### Primary Competing Hypotheses:
* **Null Hypothesis ($\mathcal{H}_0$):**  
  Machine-learning-assisted event selection does not provide a statistically meaningful improvement in expected Higgs boson analysis sensitivity compared with the conventional physics-motivated cut-based baseline ($\mathcal{S}_{\text{ML}} \le \mathcal{S}_{\text{Classical}}$).
* **Alternative Hypothesis ($\mathcal{H}_1$):**  
  Machine-learning-assisted event selection provides a statistically meaningful improvement in expected Higgs boson analysis sensitivity compared with the conventional physics-motivated cut-based baseline ($\mathcal{S}_{\text{ML}} > \mathcal{S}_{\text{Classical}}$).

### Secondary Hypotheses:
* **$\mathcal{H}_2$ (Classification Capacity):** ML algorithms achieve higher candidate-level discrimination (ROC-AUC / PR-AUC) than rectangular cuts.
* **$\mathcal{H}_3$ (Physical Attribution):** ML decision boundaries are driven by physically meaningful observables ($Z_2$ mass, lepton isolation, angular variables) rather than detector artifacts.
* **$\mathcal{H}_4$ (Methodological Stability):** The relative performance ranking is stable under cross-validation splits, random seeds, and systematic variations.
* **$\mathcal{H}_5$ (Translation to Sensitivity):** Improvements in candidate-level classification translate into measurable gains in profile-likelihood statistical significance.

---

## 5. Scientific Method & Experimental Comparison

HEPForge executes a **Dual-Track Comparative Experiment**:
* **Track A (Classical Baseline):** CMS Open Data & MC $\to$ Common Ingestion & Calibration $\to$ Standard Sequential Rectangular Cuts ($p_T, \eta, m_{Z_1}, m_{Z_2}, I_{\text{rel}}, \text{SIP}_{3D}$) $\to$ Selected $4\ell$ Sample $\to$ Profile Likelihood Statistical Fit.
* **Track B (ML-Assisted):** CMS Open Data & MC $\to$ Same Ingestion & Calibration $\to$ Feature Extraction (kinematics, decay angles, isolation) $\to$ Supervised Multivariate Classifier (BDT / DNN) $\to$ Optimized Threshold Selection $\to$ Selected $4\ell$ Sample $\to$ Profile Likelihood Statistical Fit.

---

## 6. Measurements & 5-Level Success Metric

The outcome of the investigation is determined hierarchically across five levels:

1. **Level 1 (ML Classification):** ROC-AUC, PR-AUC, Signal Efficiency ($\epsilon_S$), Background Rejection ($1 - \epsilon_B$).
2. **Level 2 (Physics Separation):** Signal-to-Background ratio ($S/B$) in the $118\text{--}130\text{ GeV}$ window, signal retention ($N_S$), background yield ($N_B$).
3. **Level 3 (Expected Statistical Sensitivity — Primary Outcome):** Expected profile-likelihood discovery significance ($Z_\sigma$), uncertainty on signal strength modifier ($\sigma(\hat{\mu})$).
4. **Level 4 (Robustness & Stability):** Cross-validation variance $\text{Var}(Z)$, seed stability, stability under $\pm 1\sigma, \pm 2\sigma$ systematic variations.
5. **Level 5 (Interpretability):** SHAP feature attribution consistency, permutation feature ranking, absence of unphysical kinematic sculpting.

---

## 7. Experimental Controls & Invariants

To eliminate confounding biases, the following elements are strictly identical between Track A and Track B:
* The collision datasets and Monte Carlo simulation samples.
* Reconstructed object collections, calibrations, and energy scale/smearing corrections.
* Common pre-selection acceptance criteria (trigger requirements, minimum $p_T$ and $|\eta|$ bounds).
* Signal mass search window ($118\text{--}130\text{ GeV}$) and sideband definitions ($70\text{--}118\text{ GeV}$ and $130\text{--}180\text{ GeV}$).
* The statistical inference engine (likelihood function structure, parameterization of systematic uncertainties, test statistic definition).

---

## 8. Falsification & Decision Criteria

The alternative hypothesis $\mathcal{H}_1$ is considered **falsified / unsupported** if any of the following conditions occur:
1. $\Delta Z_{\text{stat-only}} = Z_{\text{ML}} - Z_{\text{Classical}} \le 0$ (ML selection fails to improve statistical-only sensitivity).
2. $\Delta Z_{\text{stat+syst}} \le 0$ despite $\Delta Z_{\text{stat-only}} > 0$ (ML improvements are eliminated once experimental and theoretical systematic uncertainties are included).
3. The ML model sculpts an artificial resonance in the background $m_{4\ell}$ distribution in the signal region, rendering sideband background estimation invalid.
4. The ML model fails Level 5 interpretability audits by relying primarily on unphysical variables, run numbers, or simulation-specific artifacts.

Under any of these conditions, the Null Hypothesis $\mathcal{H}_0$ is maintained, and the reasons for ML failure are formally documented.

---

## 9. Research Boundaries & Limitations

1. **Independent Study:** HEPForge is an independent academic research and analytical project. It is **not** an official publication, measurement, or discovery statement of the CMS Collaboration or CERN.
2. **Public Data Scope:** The analysis is bounded by the public datasets, detector calibrations, and simulation samples available on the CERN Open Data Portal.
3. **Educational & Methodological Scope:** The primary objective is methodological comparison and educational open science; no claim of discovering new physics beyond the Standard Model is made.

---

## 10. Open Science & Reproducibility Standard

To ensure full scientific reproducibility:
* All code, configurations, data ingestion pipelines, and statistical models will be documented with exact versioning.
* Random seeds are fixed globally across all statistical and machine learning operations.
* All data transformations are fully reproducible from raw open data schemas without proprietary internal tool dependencies.
* Documentation follows a strict phase-gate progression from Phase 1 through Phase 17.
