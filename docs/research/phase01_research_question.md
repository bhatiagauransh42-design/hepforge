# HEPForge Phase 1 — Research Question, Hypotheses & Theoretical Scope

**Project Name:** HEPForge  
**Phase:** 01 — Research Definition, Hypotheses & Experimental Design  
**Document ID:** `DOC-RES-01-RQ`  
**Status:** Completed / Baseline Defined  
**Scope:** High-Energy Physics (Collider Phenomenology & Data Analysis)  

---

## 1. Executive Summary & Research Problem

The discovery of the Higgs boson by the ATLAS and CMS collaborations at the CERN Large Hadron Collider (LHC) in 2012 completed the Standard Model (SM) of particle physics and inaugurated an era of precision electroweak and Higgs characterization. Among the accessible decay modes, the four-lepton decay channel mediated by intermediate neutral gauge bosons:

$$pp \to H + X \to Z Z^{(*)} + X \to 4\ell + X \quad (\ell \in \{e, \mu\})$$

is universally designated the **"golden channel"**. Despite having a small branching fraction ($\mathcal{B}(H \to ZZ^* \to 4\ell) \approx 1.25 \times 10^{-4}$ at $m_H \approx 125\text{ GeV}$), it exhibits an exceptionally high signal-to-background ratio ($S/B$), a fully reconstructible kinematic final state without missing momentum from neutrinos, and exquisite mass resolution ($\approx 1\text{--}2\%$) provided by the precision tracking and electromagnetic/muon calorimetry of modern collider detectors.

In standard experimental analyses performed by LHC collaborations, event selection relies primarily on physics-motivated cut-based criteria or matrix-element kinematic discriminants. With the growth of modern statistical learning techniques (machine learning / ML), supervised classifiers (such as Boosted Decision Trees and Deep Neural Networks) are increasingly explored to isolate signal candidates from irreducible and reducible electroweak backgrounds.

However, a fundamental methodological question persists: **Does the application of machine learning classifiers in event selection yield a genuine, statistically meaningful improvement in the final physics sensitivity (such as expected discovery significance or signal strength precision) when subjected to realistic systematic uncertainties and data limitations, compared to well-optimized conventional physics selections?**

HEPForge addresses this specific scientific inquiry independently, utilizing open-access collision and simulation data provided by the CMS Collaboration via the CERN Open Data Portal.

---

## 2. Theoretical & Experimental Context

### 2.1 The $H \to ZZ^{(*)} \to 4\ell$ Process
The production of the Higgs boson at LHC proton-proton collision energies ($\sqrt{s} = 7, 8, 13\text{ TeV}$) occurs through four primary mechanisms:
1. **Gluon-gluon fusion ($gg\text{F}$):** $\sigma \approx 87\text{--}90\%$ of total cross section, mediated predominantly by a virtual top-quark loop.
2. **Vector Boson Fusion ($\text{VBF}$):** $qq' \to qq' H$, characterized by two forward jets with large rapidity separation and high dijet invariant mass.
3. **Associated Vector Boson Production ($VH$ / Higgstrahlung):** $q\bar{q}' \to W/Z + H$.
4. **Associated Heavy Quark Production ($t\bar{t}H$):** $gg, q\bar{q} \to t\bar{t}H$.

The decay of an on-shell Higgs boson ($m_H \approx 125\text{ GeV}$) to a pair of $Z$ bosons proceeds with one on-shell $Z$ boson ($m_{Z_1} \approx m_Z \approx 91.1876\text{ GeV}$) and one off-shell $Z^*$ boson ($m_{Z_2} < m_Z - m_{Z_1} \approx 34\text{ GeV}$), since $m_H < 2 m_Z$.

Each $Z^{(*)}$ decays leptonically to a pair of oppositely charged, same-flavour leptons ($e^+e^-$ or $\mu^+\mu^-$), yielding three distinct final states:
* **$4\mu$ channel:** $H \to Z Z^* \to \mu^+\mu^-\mu^+\mu^-$ (highest reconstruction efficiency and cleanest mass resolution).
* **$4e$ channel:** $H \to Z Z^* \to e^+e^-e^+e^-$ (affected by bremsstrahlung radiation in tracker material).
* **$2e2\mu$ channel:** $H \to Z Z^* \to e^+e^-\mu^+\mu^-$ / $\mu^+\mu^-e^+e^-$ (intermediate resolution, twice the statistical rate of identical-flavour channels due to combinatorics).

### 2.2 Background Topology & Composition
The signal $H \to 4\ell$ must be discriminated from two distinct background categories:

1. **Irreducible Background ($q\bar{q} \to ZZ^{(*)} / gg \to ZZ^{(*)}$):**
   * Produces four prompt, isolated, opposite-sign, same-flavour leptons from genuine non-resonant electroweak diboson production.
   * Dominates in the $m_{4\ell}$ continuum across the intermediate and high mass regions.
   * Exhibits distinct production kinematics and angular distributions compared to a spin-0 scalar resonance.

2. **Reducible Backgrounds ($Z + \text{jets}$, $t\bar{t}$, $WZ + \text{jets}$):**
   * Arise from processes where one or more leptons originate from heavy-flavour hadron decays (e.g., $b$-quarks in $t\bar{t}$ or $Z+b\bar{b}$) or misidentified hadronic jets/fakes in $Z+\text{jets}$.
   * These "fake" or "non-prompt" leptons are characterized by secondary decay vertices, non-zero impact parameters relative to the primary interaction vertex, and substantial surrounding hadronic energy activity (poor isolation).

### 2.3 Role and Limits of Machine Learning
Supervised machine learning algorithms (e.g., gradient boosted decision trees, multi-layer perceptrons) excel at learning non-linear multidimensional correlations among lepton kinematics, isolation profiles, impact parameter significances, and production angular decay observables. 

However, in experimental high-energy physics, higher classification accuracy (or higher Area Under the ROC Curve, ROC-AUC) does **not** automatically guarantee superior physics sensitivity. Potential failure modes include:
* **Mass Sculpting:** Classifiers exploiting kinematic correlations correlated with $m_{4\ell}$ can distort the background invariant mass spectrum, creating artificial bumps or invalidating sideband interpolation methods.
* **Systematic Vulnerability:** Classifiers may exploit subtle features that suffer from significant simulation mismodeling or high theoretical uncertainties, degrading the statistical significance once profile likelihood nuisance parameters are incorporated.
* **Overtraining / Overfitting:** In low-event-count regimes, models may latch onto statistical fluctuations in simulated background samples.

Therefore, evaluating ML interventions strictly in terms of end-stage statistical inference is mandatory.

---

## 3. Primary Research Question

The formal central research question guiding the entirety of the HEPForge investigation is:

> **"Can machine-learning-assisted event selection improve the statistical sensitivity of an independent Higgs boson analysis in the $H \to ZZ^{(*)} \to 4\ell$ channel using CMS Open Data, compared with a conventional physics-motivated cut-based analysis?"**

### PICOS / PICO Research Formulation

To ensure experimental precision, the research question is structured under the formal PICOS framework:

| Component | Formal Definition | Operational Specification |
| :--- | :--- | :--- |
| **Population ($P$)** | Proton-proton collision events at LHC energies reconstructed with the CMS detector. | Publicly available CMS Open Data primary collision datasets and corresponding official Monte Carlo simulated samples for $H \to ZZ^* \to 4\ell$ signal and SM backgrounds ($q\bar{q}\to ZZ$, $gg\to ZZ$, $Z+\text{jets}$, $t\bar{t}$). |
| **Intervention ($I$)** | Machine-learning-assisted event selection. | Multivariate classification architectures (e.g., BDTs, Neural Networks) trained on physical observables to perform optimal signal/background discrimination and candidate filtering. |
| **Comparator ($C$)** | Conventional physics-motivated cut-based selection. | Standard sequential rectangular cut-based selection methodology aligned with published baseline LHC/CMS Higgs selection topologies (lepton kinematics, $m_{Z_1}/m_{Z_2}$ mass windows, isolation, and vertex constraints). |
| **Outcome ($O$)** | Expected statistical sensitivity of the analysis. | Expected discovery significance ($Z_\sigma$), precision on signal strength modifier ($\mu = \sigma/\sigma_{\text{SM}}$), and profile likelihood test statistic distributions incorporating systematic uncertainties. |
| **Study Design ($S$)** | Comparative dual-track observational / simulation-benchmarked analysis. | Identical underlying reconstruction, calibration, sample splitting, and statistical inference machinery applied symmetrically to both selection tracks. |

---

## 4. Secondary Research Questions (RQ1 – RQ10)

To systematically address the primary research question, ten secondary research questions (RQs) are established. Each secondary question resolves a critical dependency in the physics pipeline:

```
                      +---------------------------------------+
                      |       Primary Research Question       |
                      +---------------------------------------+
                                          |
         +--------------------------------+--------------------------------+
         |                                |                                |
  [Data & Physics]              [Selection & ML]                 [Statistical & Robustness]
  RQ1: Dataset Info             RQ4: Cut-Based Baseline          RQ8: Physics Sensitivity
  RQ2: Candidate Recon          RQ5: Feature Salience            RQ9: Systematics Survival
  RQ3: Background Mix           RQ6: ML Classification           RQ10: Reproducibility
                                RQ7: ML Interpretability
```

### Detailed Secondary Research Questions:

* **RQ1 (Dataset Information):** *What physical and statistical information is contained in the selected CMS Open Data and simulated samples?*  
  * *Rationale:* Establishes data integrity, integrated luminosity, available trigger paths, reconstructed object formats (AOD/MiniAOD/NanoAOD equivalents), and sample weights.
* **RQ2 (Object & Event Reconstruction):** *How effectively can four-lepton Higgs candidates ($4e, 4\mu, 2e2\mu$) be reconstructed from raw/processed physics objects?*  
  * *Rationale:* Validates lepton identification, momentum corrections, isolation definitions, and correct $Z_1/Z_2$ pairing logic.
* **RQ3 (Background Characterization):** *Which background processes dominate the selected sample across different kinematic regions?*  
  * *Rationale:* Maps out the relative fractions of irreducible $ZZ^*$ vs reducible $Z+\text{jets}$ and $t\bar{t}$ in the signal region ($115\text{--}135\text{ GeV}$) and mass sidebands.
* **RQ4 (Classical Baseline Performance):** *How effective is standard physics-motivated cut-based selection in isolating the Higgs signal while suppressing reducible and irreducible backgrounds?*  
  * *Rationale:* Creates the fixed, reproducible benchmark against which the ML intervention will be tested.
* **RQ5 (Observable Discrimination Power):** *Which event-level observables (kinematic, angular, topological, isolation) contain the highest mutual information and separation power for signal vs background?*  
  * *Rationale:* Guides feature engineering and prevents feeding redundant or noisy variables into ML pipelines.
* **RQ6 (ML Classification Efficiency):** *Can supervised ML algorithms improve signal efficiency and background rejection at the candidate classification level compared to rectangular cuts?*  
  * *Rationale:* Evaluates the pure Level-1 classification performance (ROC-AUC, PR-AUC, purity) before statistical inference.
* **RQ7 (Feature Attribution & Physics Drivers):** *Which physical observables drive ML model predictions, and do they align with expected electroweak and decay dynamics?*  
  * *Rationale:* Ensures the model is learning physical relationships (e.g., $Z_2$ off-shell threshold, decay angles, isolation) rather than artifacts or unphysical correlations.
* **RQ8 (Classification to Sensitivity Translation):** *Does improved classification performance (Level 1) directly translate into enhanced expected statistical sensitivity (Level 3) in the $m_{4\ell}$ spectrum?*  
  * *Rationale:* Directly tests the core scientific hypothesis that ML improvements survive the projection into the final statistical estimator.
* **RQ9 (Systematic & Methodological Resilience):** *Does any observed ML advantage persist when realistic experimental and theoretical systematic uncertainties are included in the likelihood fit?*  
  * *Rationale:* Determines whether ML-driven event yields are compromised by higher systematic vulnerability.
* **RQ10 (Robustness & Reproducibility):** *Are the conclusions stable under variations of random seeds, sample splits, model architectures, and open-source software environments?*  
  * *Rationale:* Guarantees that the findings represent generalizable physics conclusions rather than specific optimization anomalies.

---

## 5. Hypotheses Formulation

Scientific rigor requires defining mutually exclusive, testable, and falsifiable hypotheses.

### 5.1 Primary Hypotheses

* **Null Hypothesis ($H_0$):**
  $$\mathcal{H}_0: \quad \mathcal{S}_{\text{ML}} \le \mathcal{S}_{\text{Classical}}$$
  *Machine-learning-assisted event selection does not provide a statistically meaningful improvement in the expected Higgs boson analysis sensitivity ($\mathcal{S}$) compared with the conventional physics-motivated cut-based baseline, when evaluated under identical statistical inference frameworks and systematic uncertainties.*

* **Alternative Hypothesis ($H_1$):**
  $$\mathcal{H}_1: \quad \mathcal{S}_{\text{ML}} > \mathcal{S}_{\text{Classical}}$$
  *Machine-learning-assisted event selection provides a statistically meaningful improvement in the expected Higgs boson analysis sensitivity ($\mathcal{S}$) compared with the conventional physics-motivated cut-based baseline, under equivalent conditions.*

### 5.2 Secondary Hypotheses

* **Hypothesis $H_2$ (ML Discrimination Capacity):**
  *Supervised machine learning algorithms achieve higher signal efficiency at equal background rejection (and higher ROC-AUC / PR-AUC) than rectangular cut-based selections on the multidimensional feature space.*
* **Hypothesis $H_3$ (Physical Feature Salience):**
  *The primary features contributing to ML decision boundaries correspond directly to established physical observables (e.g., lepton isolation, impact parameter significance, $Z_2$ mass, helicity decay angles).*
* **Hypothesis $H_4$ (Systematic & Methodological Stability):**
  *The relative performance comparison between classical and ML selections remains qualitatively stable under variations in sample partitioning, training seeds, and systematic uncertainty scalings.*
* **Hypothesis $H_5$ (Discrimination-to-Sensitivity Translation):**
  *Gains in candidate-level classification metrics (ROC-AUC, Level 1) produce proportional gains in profile-likelihood-based statistical sensitivity (Level 3).*

### 5.3 Critical Scientific Distinction: $H_2$ vs $H_5$

A central principle of HEPForge is the explicit decoupling of Hypothesis $H_2$ from Hypothesis $H_5$:

$$\text{Validation of } H_2 \not\implies \text{Validation of } H_5$$

```
+------------------------------------+        Does NOT         +-------------------------------------+
|         Hypothesis H2              |       Guarantee         |            Hypothesis H5            |
| ML improves candidate-level        |   =================>   | Improved classification translates  |
| classification (ROC-AUC / PR-AUC)  |                         | to higher physics sensitivity (Z)   |
+------------------------------------+                         +-------------------------------------+
                  |                                                              |
                  +-------------> [ Potential Pitfalls ] <-----------------------+
                                  - Invariant mass sculpting
                                  - Increased systematic vulnerability
                                  - Statistical fluctuations in low-N tails
                                  - Over-constraining background templates
```

A scenario where an ML classifier achieves $\text{ROC-AUC} = 0.95$ (validating $H_2$) but fails to improve the profile likelihood significance $\mathcal{Z}$ over the cut-based baseline (refuting $H_5$) is a **completely valid, publishable, and scientifically informative result**.

---

## 6. Research Variables

### 6.1 Independent Variables (Inputs & Design Choices)

| Category | Variable / Parameter | Physical / Methodological Description | Verification Status |
| :--- | :--- | :--- | :--- |
| **Lepton Kinematics** | $p_T^{\ell_1}, p_T^{\ell_2}, p_T^{\ell_3}, p_T^{\ell_4}$ | Transverse momentum of sorted leptons ($p_T^1 > p_T^2 > p_T^3 > p_T^4$). | Defined in Phase 2 |
| | $\eta^{\ell}, \phi^{\ell}$ | Pseudorapidity and azimuthal angle of each lepton. | Defined in Phase 2 |
| **Reconstructed $Z$ Systems** | $m_{Z_1}, m_{Z_2}$ | Invariant mass of on-shell ($Z_1$, closest to $m_Z$) and off-shell ($Z_2$) pairs. | Defined in Phase 2 |
| | $p_T^{Z_1}, p_T^{Z_2}, \Delta R(Z_1, Z_2)$ | Transverse momentum of $Z$ systems and spatial angular separation. | Defined in Phase 2 |
| **Four-Lepton Resonance** | $m_{4\ell}, p_T^{4\ell}, y_{4\ell}$ | Invariant mass, transverse momentum, and rapidity of the $4\ell$ candidate. | Defined in Phase 2 |
| **Decay Angular Observables** | $\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$ | 5 production and helicity decay angles in the Collins-Soper / center-of-mass frame. | Defined in Phase 2 |
| **Lepton Identification & Isolation** | $I_{\text{rel}}^{\ell}, \text{SIP}_{3D}^{\ell}$ | Relative particle-flow isolation and 3D impact parameter significance. | Defined in Phase 2 |
| **Event Topology** | $N_{\text{jets}}, H_T, E_T^{\text{miss}}$ | Associated jet multiplicity, scalar sum of jet $p_T$, and missing transverse energy. | Defined in Phase 2 |
| **Selection Strategy** | Cut-based vs ML | Methodological decision: sequential rectangular cuts vs multivariate score thresholding. | Project Parameter |
| **Classifier Architecture** | BDT vs MLP / Dense NN | Algorithmic model selection for multivariate discrimination. | Defined in Phase 11 |

### 6.2 Dependent Variables (Measured Outcomes)

* **Level 1 (ML Classification):** Signal efficiency ($\epsilon_S$), background rejection ($1 - \epsilon_B$), Area Under Receiver Operating Characteristic Curve (ROC-AUC), Precision-Recall AUC (PR-AUC).
* **Level 2 (Physics Separation):** Signal-to-Background ratio ($S/B$) in the signal region ($118 < m_{4\ell} < 130\text{ GeV}$), signal retention ($N_S$), background yield ($N_B$).
* **Level 3 (Statistical Sensitivity):** Expected discovery significance ($Z_\sigma = \sqrt{2((S+B)\ln(1+S/B) - S)}$ or profile likelihood equivalent), expected upper limit on cross section $\mu_{95\%}$, standard error on fitted signal strength modifier $\sigma(\hat{\mu})$.
* **Level 4 (Robustness & Stability):** Variance of test statistic across $K$-folds and random initialization seeds ($\text{Var}(\mathcal{Z})$), performance degradation under systematic variations ($\Delta \mathcal{Z}_{\text{syst}}$).
* **Level 5 (Interpretability):** SHAP feature attribution values, Permutation Feature Importance ranking, Gini importance index.

### 6.3 Control Variables & Standardization
To prevent bias, the following parameters are held strictly invariant across Classical (Track A) and ML (Track B) pipelines:
* The collision dataset and Monte Carlo simulation event collections.
* Lepton reconstruction, identification definitions, and momentum calibration.
* Trigger definitions and pre-selection acceptance filters.
* Primary vertex and event quality filters.
* Definition of the signal mass window ($118\text{--}130\text{ GeV}$) for final counting/fitting.
* Profiling and statistical fit machinery (likelihood construction, test statistic calculation).

---

## 7. Assumptions & Scientific Scope

### 7.1 Assumptions Register

| ID | Assumption Statement | Rationale | Potential Impact | Validation Plan | Validation Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ASSUMP-01` | CMS Open Data contains sufficient four-lepton candidate events and simulated samples to model signal and dominant backgrounds. | Open Data releases for Run 1 / Run 2 include validated double-lepton and single-lepton primary datasets. | Inadequate statistics would limit precision of statistical inference. | Inspect dataset metadata and event counts. `REQUIRES VERIFICATION` | Phase 3 |
| `ASSUMP-02` | Monte Carlo simulations accurately describe the underlying physics distributions and detector response within estimated systematic uncertainties. | Standard CMS validation suites benchmark simulation against collision data. | Discrepancies could lead to simulation-to-data transfer bias in ML models. | Perform Data vs MC control region comparisons (e.g. on-shell $Z \to 2\ell$). `REQUIRES VERIFICATION` | Phase 4, Phase 6 |
| `ASSUMP-03` | Lepton isolation and impact parameter variables are adequately modeled without severe detector-level artifacts. | Reducible background suppression heavily relies on lepton isolation and tracking quality. | Poor modeling would artificially inflate ML performance on simulation. | Validate isolation variables in $Z \to \ell^+\ell^-$ control samples. `REQUIRES VERIFICATION` | Phase 5 |
| `ASSUMP-04` | Irreducible $q\bar{q} \to ZZ$ and $gg \to ZZ$ backgrounds can be modeled via available simulation or parameterized shapes. | Standard LHC analyses use MC templates or matrix-element calculations. | Inaccurate background shapes would bias profile likelihood fits. | Validate sideband modeling ($m_{4\ell} > 135\text{ GeV}$). `REQUIRES VERIFICATION` | Phase 6 |
| `ASSUMP-05` | Standard Asymptotic approximations (Wilks' theorem, Cowan et al.) are applicable for likelihood-based significance estimates, or toy MC can be deployed. | Standard high-energy physics statistical methodology. | Overestimation or underestimation of statistical significance. | Check validity conditions and asymptotic constraints. `REQUIRES VERIFICATION` | Phase 9 |

---

## 8. Limitations & Boundaries

To preserve strict scientific integrity, the explicit boundaries of the HEPForge investigation are documented:

1. **Independent Academic Analysis:** HEPForge is an independent study conducted using publicly released CMS Open Data. It is **not** an official measurement or statement of the CMS Collaboration or CERN.
2. **No Official Discovery Claims:** HEPForge does not make claims of "discovering" or "re-discovering" new physics; rather, it benchmarks methodological techniques on open scientific datasets.
3. **Data Release Constraints:** The analysis is bounded by the specific detector conditions, trigger menus, integrated luminosities, and data formats available in public releases. Detailed proprietary calibrations, alignment conditions, or internal analysis tools may not be accessible.
4. **Computational Scope:** Model exploration is bounded by accessible computational hardware; ultra-large foundation models are not required when tabular BDTs and deep neural networks adequately capture physical kinematic manifolds.
