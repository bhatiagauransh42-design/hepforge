# HEPForge Phase 1 — Experimental Design & Comparative Framework

**Project Name:** HEPForge  
**Phase:** 01 — Research Definition, Hypotheses & Experimental Design  
**Document ID:** `DOC-RES-01-EXP`  
**Status:** Completed / Baseline Defined  
**Scope:** High-Energy Physics (Collider Phenomenology & Data Analysis)  

---

## 1. Dual-Track Comparative Architecture

To conduct a scientifically valid comparison between conventional physics-driven event selection and machine-learning-assisted event selection, HEPForge implements a strict **Dual-Track Experimental Architecture**.

Both tracks share identical upstream data processing (data ingestion, object calibration, pre-selection) and downstream statistical evaluation (mass modeling, profile likelihood fitting, systematic uncertainty incorporation). The *only* variable manipulated between the tracks is the selection mechanism itself.

```
                                  [ CMS Open Data & MC Samples ]
                                                 |
                                                 v
                              [ Stage 0: Common Ingestion & Quality Filters ]
                                                 |
                                                 v
                              [ Stage 1: Object Reconstruction & Calibration ]
                                                 |
                                                 v
                              [ Stage 2: Common Pre-Selection Acceptance ]
                                                 |
                       +-------------------------+-------------------------+
                       |                                                   |
                       v                                                   v
        +-----------------------------+                     +-----------------------------+
        |   TRACK A: Classical        |                     |   TRACK B: ML-Assisted      |
        |   Cut-Based Selection       |                     |   Multivariate Selection    |
        +-----------------------------+                     +-----------------------------+
        | - Sequential rectangular    |                     | - Feature extraction        |
        |   kinematic cuts            |                     | - BDT / DNN probability     |
        | - Mass windows (mZ1, mZ2)   |                     |   threshold optimization    |
        | - Standard isolation cuts   |                     | - Multidimensional boundary |
        +-----------------------------+                     +-----------------------------+
                       |                                                   |
                       +-------------------------+-------------------------+
                                                 |
                                                 v
                                  [ Stage 4: Selected 4l Sample ]
                                                 |
                                                 v
                              [ Stage 5: Signal & Background Modeling ]
                                                 |
                                                 v
                              [ Stage 6: Profile Likelihood Statistical Fit ]
                                                 |
                                                 v
                              [ Stage 7: Sensitivity & Robustness Evaluation ]
```

---

## 2. Analysis Tracks Specification

### 2.1 Track A: Classical Baseline Pipeline
Track A implements the standard, physics-motivated sequential cut-based selection strategy historically utilized in CMS and ATLAS Higgs boson discovery publications in the $H \to ZZ^* \to 4\ell$ channel:

1. **Lepton Acceptance & Identification:**
   * Require 4 reconstructed leptons ($\mu^+\mu^-\mu^+\mu^-$, $e^+e^-e^+e^-$, or $e^+e^-\mu^+\mu^-$).
   * Lepton $p_T$ thresholds: $p_T^{\ell_1} > 20\text{ GeV}$, $p_T^{\ell_2} > 10\text{ GeV}$, $p_T^{\ell_3, \ell_4} > 5\text{--}7\text{ GeV}$ (depending on lepton flavour).
   * Lepton pseudorapidity: $|\eta^\mu| < 2.4$, $|\eta^e| < 2.5$.
2. **Pairing & Resonant Mass Constraints:**
   * Select the pair of same-flavour, opposite-sign leptons with invariant mass closest to the nominal $Z$ boson mass as $Z_1$:
     $$40\text{ GeV} < m_{Z_1} < 120\text{ GeV}$$
   * Select the remaining pair as $Z_2$:
     $$12\text{ GeV} < m_{Z_2} < 120\text{ GeV}$$
3. **Lepton Isolation & Vertex Constraints:**
   * Particle-flow relative isolation: $I_{\text{rel}}^{\ell} < I_{\text{cut}}$ (typically $< 0.35\text{--}0.40$).
   * 3D impact parameter significance: $\text{SIP}_{3D} < 4.0$ for all four leptons (suppresses non-prompt heavy-flavour decays).
4. **Resonance Window & Statistical Fitting:**
   * Signal search window: $118 < m_{4\ell} < 130\text{ GeV}$.
   * Sideband normalization: $m_{4\ell} \in [70, 118] \cup [130, 180]\text{ GeV}$.

### 2.2 Track B: Machine-Learning-Assisted Pipeline
Track B utilizes identical input objects from the pre-selection acceptance stage but replaces sequential rectangular cuts with a multidimensional statistical classifier:

1. **Feature Engineering & Preprocessing:**
   * Extraction of kinematic variables ($p_T, \eta, \phi$ of leptons and reconstructed $Z$ pairs).
   * Angular observables in the center-of-mass and Collins-Soper frames ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$).
   * Continuous isolation and vertex quality variables ($I_{\text{rel}}^{\ell_i}, \text{SIP}_{3D}^{\ell_i}$).
   * Invariant masses of sub-systems ($m_{Z_1}, m_{Z_2}, m_{4\ell}$). *(Note: $m_{4\ell}$ must be treated with caution during training to avoid mass sculpting).*
2. **Classifier Training & Validation:**
   * Model architectures: Gradient Boosted Decision Trees (e.g., XGBoost, LightGBM) and Multi-Layer Perceptrons (PyTorch / scikit-learn).
   * Cross-validation: Strict $K$-fold stratified cross-validation and dedicated blind test partitions.
3. **Decision Boundary Optimization:**
   * Selection threshold $y_{\text{ML}} > \tau$ optimized directly on expected statistical significance or $S/\sqrt{S+B}$ within the signal window, rather than default $0.5$ classification threshold.
4. **Statistical Fitting:**
   * Evaluated using the exact same profile likelihood and unbinned/binned template fit as Track A.

---

## 3. Comparative Controls & Confounder Management

To guarantee that observed differences in performance stem solely from the selection algorithm and not methodological artifacts, the experimental framework establishes strict controls:

| Potential Confounder | Mechanism of Bias | Control Strategy in HEPForge |
| :--- | :--- | :--- |
| **Different Input Datasets** | Using different event samples or luminosity ranges between tracks would invalidate comparisons. | **Strict Dataset Parity:** Both tracks operate on the exact same event collections and metadata. |
| **Lepton Calibration Discrepancies** | Applying different energy scale/resolution corrections would change mass resolution artificially. | **Unified Calibration Module:** A single shared calibration and energy correction module is applied before splitting into tracks. |
| **Train/Test Sample Contamination** | Training an ML model on data that is subsequently evaluated in Track B (data leakage) creates artificial superiority. | **Strict K-Fold / Blind Partitioning:** Track B is evaluated purely on out-of-fold / blind test sets. Track A is evaluated on the exact same test partitions to maintain sample-size equivalence. |
| **Mass Sculpting / Invariant Mass Bias** | If the ML model learns $m_{4\ell}$ directly, it may sculpt an artificial peak in the background $m_{4\ell}$ spectrum, mimicking a Higgs signal. | **Mass-Decorrelation Techniques:** Test mass-agnostic training (omitting $m_{4\ell}$ or applying uniform gradient boosting / adversarial training) and monitor sideband background shapes. |
| **Differing Signal Search Windows** | Using different $m_{4\ell}$ integration boundaries ($[118, 130]$ vs $[115, 135]$) would distort $S/B$ comparisons. | **Standardized Signal & Sideband Windows:** Identical mass windows are enforced across both tracks. |
| **Inconsistent Statistical Modeling** | Using simple Poisson counting for Track A while using full profile likelihood unbinned shape fits for Track B. | **Unified Statistical Inference Engine:** Both tracks pass their selected candidate events to the exact same likelihood-fitting pipeline. |
| **Systematic Uncertainty Neglect** | Comparing raw $S/\sqrt{B}$ without including nuisance parameters that disproportionately penalize one track. | **Symmetric Nuisance Parameter Integration:** Identical systematic uncertainties (luminosity, lepton ID/ISO, theory cross sections) are parameterized in the profile likelihood for both tracks. |

---

## 4. Evaluation Strategy: 5-Level Success Hierarchy

Success in HEPForge cannot be summarized by a single machine learning metric such as accuracy or ROC-AUC. High classification accuracy is meaningless if it leads to degraded mass resolution or unconstrained background systematics.

Therefore, an integrated **5-Level Evaluation Hierarchy** is defined:

```
+-------------------------------------------------------------------------+
| Level 5: Interpretability & Physics Attribution                         |
| (SHAP values, Permutation Feature Importance, kinematic physics checks)  |
+-------------------------------------------------------------------------+
                                     ^
+-------------------------------------------------------------------------+
| Level 4: Robustness & Methodological Stability                          |
| (Seed stability, K-fold variance, systematic degradation testing)       |
+-------------------------------------------------------------------------+
                                     ^
+-------------------------------------------------------------------------+
| Level 3: Expected Physics Sensitivity (PRIMARY OUTCOME)                 |
| (Expected significance Z_sigma, signal strength error sigma(mu))        |
+-------------------------------------------------------------------------+
                                     ^
+-------------------------------------------------------------------------+
| Level 2: Physics Separation & Mass Spectrum Integrity                   |
| (Signal/Background ratio S/B, signal retention, sideband smoothness)    |
+-------------------------------------------------------------------------+
                                     ^
+-------------------------------------------------------------------------+
| Level 1: Machine Learning Classification Metrics                        |
| (ROC-AUC, PR-AUC, signal efficiency vs background rejection)            |
+-------------------------------------------------------------------------+
```

### 4.1 Level 1: ML Discrimination Performance
* **Metrics:** ROC-AUC, PR-AUC, Signal Efficiency ($\epsilon_S$), Background Rejection ($1 - \epsilon_B$), Confusion Matrix at optimal threshold.
* **Purpose:** Validates that the ML model has successfully captured multidimensional feature correlations and achieved separation at the candidate event level.
* **Condition:** Necessary, but **not** sufficient to declare success.

### 4.2 Level 2: Physical Separation & Spectrum Integrity
* **Metrics:** Signal-to-Background ratio ($S/B$) in the Higgs window, total expected signal yield ($N_S$), total expected background yield ($N_B$), smoothness of the background invariant mass spectrum across sidebands ($m_{4\ell} \in [70, 115] \cup [130, 180]\text{ GeV}$).
* **Purpose:** Ensures the selection preserves signal events without distorting background distributions or creating artificial resonance structures.

### 4.3 Level 3: Expected Statistical Sensitivity (Primary Objective)
* **Metrics:** 
  * Expected discovery significance ($Z_\sigma$) computed via profile likelihood ratio:
    $$q_0 = -2 \ln \frac{\mathcal{L}(\mu=0, \hat{\hat{\boldsymbol{\theta}}})}{\mathcal{L}(\hat{\mu}, \hat{\boldsymbol{\theta}})}, \quad Z = \sqrt{q_0}$$
  * Expected uncertainty on the signal strength modifier: $\sigma(\hat{\mu})$.
  * Expected $95\%$ CL upper limit on $\sigma / \sigma_{\text{SM}}$ under the background-only hypothesis (for exclusion studies).
* **Purpose:** Forms the formal primary outcome measure for hypothesis testing ($H_0$ vs $H_1$).

### 4.4 Level 4: Robustness & Systematic Resilience
* **Metrics:**
  * Variance of expected significance across random seeds and cross-validation splits: $\text{Var}_{\text{seeds}}(Z)$.
  * Stability across diverse architectures (BDT vs MLP vs Random Forest).
  * Degradation of sensitivity when systematic uncertainties on background normalizations and shapes are varied by $\pm 1\sigma$ and $\pm 2\sigma$:
    $$\Delta Z_{\text{syst}} = \frac{Z_{\text{stat+syst}} - Z_{\text{stat-only}}}{Z_{\text{stat-only}}}$$
* **Purpose:** Confirms that the observed performance is stable and not an artifact of an over-tuned model or fragile feature set.

### 4.5 Level 5: Interpretability & Physical Attribution
* **Metrics:** SHAP (SHapley Additive exPlanations) summary plots, feature correlation matrices, single-variable feature ablation impact.
* **Purpose:** Validates that the classifier bases its decisions on physically meaningful properties (e.g., $Z_2$ mass, lepton isolation, decay angles) rather than detector boundary anomalies or simulation artifacts.

---

## 5. Summary of Experimental Safeguards

To prevent experimental bias, the following research safeguards are codified:

1. **Pre-Registration of Selection Criteria:** Selection cut values and optimization algorithms must be documented before final test evaluations.
2. **Blind Evaluation Strategy:** If collision data in the signal region is evaluated, selection thresholds and models must be trained and frozen on simulation and sideband data only, before opening the signal region.
3. **No Algorithmic Favoritism:** If Track A matches or outperforms Track B under systematic uncertainties, that result will be highlighted prominently as a key scientific conclusion.
