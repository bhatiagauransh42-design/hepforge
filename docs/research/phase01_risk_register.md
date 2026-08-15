# HEPForge Phase 1 — Research Risk Register & Mitigation Strategy

**Project Name:** HEPForge  
**Phase:** 01 — Research Definition, Hypotheses & Experimental Design  
**Document ID:** `DOC-RES-01-RISK`  
**Status:** Active Living Document  
**Scope:** High-Energy Physics (Collider Phenomenology & Data Analysis)  

---

## 1. Risk Management Framework

In experimental high-energy physics analyses and scientific machine learning, methodological, statistical, and data-integrity risks can easily compromise the validity of physical conclusions. HEPForge implements a comprehensive **Research Risk Management Framework** that identifies potential failure modes early and assigns proactive mitigation protocols and validation checkpoints across all project phases.

Risks are categorized into three primary domains:
1. **Dataset & Simulation Integrity (Data/MC)**
2. **Methodological & Machine Learning Integrity (ML/Bias)**
3. **Statistical Inference & Scientific Communication (Stat/Sci)**

---

## 2. Research Risk Matrix

| Risk ID | Category | Risk Description | Severity | Likelihood | Mitigation Strategy | Validation Phase |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `RSK-DATA-01` | Dataset | **Dataset Inadequacy / Missing Branches:** Selected CMS Open Data files may lack required low-level branches (e.g., particle-flow isolation components, 3D impact parameter $\text{SIP}_{3D}$, or specific HLT trigger paths). | **HIGH** | **MEDIUM** | Comprehensive schema inspection in Phase 3. If specific variables are absent, define mathematically sound proxy observables from available track/calorimeter collections or adapt feature set. | Phase 3 |
| `RSK-DATA-02` | Dataset | **Low Event Statistics:** Four-lepton cross sections are small; public collision datasets may contain only a few tens of candidate events in the signal region, leading to high Poisson variance. | **HIGH** | **HIGH** | Frame all statistical sensitivity metrics in terms of *expected* sensitivity using calibrated MC simulations scaled to target luminosity, while evaluating observed data as an unblinded cross-check. | Phase 3, Phase 9 |
| `RSK-DATA-03` | Data / MC | **Simulation-to-Data Mismatch (Sim2Data):** Discrepancies between MC generator physics/detector modeling and real collision data (e.g., in lepton isolation tails, pileup profiles, or fake rates). | **HIGH** | **MEDIUM** | Perform rigorous Data/MC scale-factor benchmarking using clean standard-candle control regions (e.g., on-shell $Z \to \ell^+\ell^-$) before training ML models on simulation. | Phase 4, Phase 6 |
| `RSK-ML-01` | ML | **Information Leakage (Data Leakage):** Overlap between training and evaluation samples, or leakage via global preprocessing (e.g., fitting scalers on the entire dataset prior to splitting). | **HIGH** | **LOW** | Enforce strict scikit-learn/PyTorch pipeline encapsulation where transformers and scalers are fitted solely on training folds. Implement cross-fold validation and isolated blind test sets. | Phase 10, Phase 11 |
| `RSK-ML-02` | ML | **Invariant Mass Sculpting:** Classifier utilizes correlations with $m_{4\ell}$ to separate signal, causing the background $m_{4\ell}$ distribution to develop a peak in the signal region ($125\text{ GeV}$). | **HIGH** | **HIGH** | Train classifiers with mass-agnostic feature sets (excluding $m_{4\ell}$ and highly collinear variables). Explicitly verify background shape smoothness in sidebands post-selection. | Phase 10, Phase 11, Phase 12 |
| `RSK-ML-03` | ML | **Overfitting to MC Fluctuations:** Classifiers with high capacity (deep NNs or deep BDTs) memorize statistical fluctuations in sparsely populated simulated background samples. | **MEDIUM** | **HIGH** | Apply regularized BDTs (limited tree depth, minimum child weight, subsampling) and dropout/L2 regularization in NNs. Monitor train vs validation loss curves and ROC-AUC convergence. | Phase 11 |
| `RSK-ML-04` | ML | **Unphysical Decision Boundaries:** ML model exploits detector edge effects, run number correlations, or simulation artifacts rather than true electroweak physics. | **MEDIUM** | **MEDIUM** | Deploy Level 5 interpretability audits (SHAP values, permutation feature importances, 1D/2D partial dependence plots) to confirm physical alignment. | Phase 12 |
| `RSK-STAT-01` | Statistical | **Systematic Sensitivity Collapse:** Apparent ML gains observed in statistical-only calculations ($S/\sqrt{B}$) vanish or reverse once systematic uncertainties (luminosity, theory cross sections, shape variations) are profiled. | **HIGH** | **HIGH** | Integrate nuisance parameters directly into the profile likelihood fit in Phase 9/13. Reject any ML model that improves $S/\sqrt{B}$ at the expense of increased systematic vulnerability. | Phase 9, Phase 13, Phase 14 |
| `RSK-STAT-02` | Statistical | **Selection & Optimization Bias:** Tuning cut values or ML hyperparameters iteratively while observing unblinded signal region data leads to inflated significance. | **HIGH** | **MEDIUM** | Implement strict blinding protocol: all optimization, tuning, and threshold selection must be performed on simulated datasets and sideband data only. | Phase 7, Phase 11 |
| `RSK-STAT-03` | Statistical | **Invalidity of Asymptotic Limit:** In very low count regimes, asymptotic approximations (Wilks' theorem) may underestimate or overestimate significance. | **MEDIUM** | **LOW** | Validate asymptotic profile likelihood results with toy Monte Carlo (pseudo-experiments) if signal/background counts fall below asymptotic thresholds ($N \lesssim 5$). | Phase 9 |
| `RSK-SCI-01` | Scientific | **Scientific Overinterpretation / False Claims:** Misrepresenting an independent educational/research benchmark as an official CMS Collaboration measurement or a new physics discovery. | **CRITICAL**| **LOW** | Mandate clear disclaimers across all documentation and reports explicitly defining HEPForge as an independent study on open data, not an official CMS result. | Phase 1, Phase 17 |
| `RSK-TECH-01` | Technical | **Non-Reproducibility:** Analysis results fluctuate with software versions, random seeds, or operating system environments. | **MEDIUM** | **MEDIUM** | Fix random seeds globally across all scripts (NumPy, PyTorch, scikit-learn). Containerize environments (Docker/Apptainer) or specify strict `environment.yml` lockfiles. | Phase 15 |

---

## 3. Detailed Mitigation Protocols for Critical Risks

### 3.1 Protocol A: Preventing Mass Sculpting (`RSK-ML-02`)
Mass sculpting is the most prevalent failure mode in resonance search ML. When a model sculpts a peak in the background distribution around the signal mass ($m_H \approx 125\text{ GeV}$), standard background estimation methods (e.g., polynomial or exponential sideband fits) fail catastrophically.

* **Action 1 (Feature Exclusion):** Exclude $m_{4\ell}$ and direct kinematic combinations that trivially reconstruct $m_{4\ell}$ from the feature matrix $\mathbf{X}_{\text{train}}$.
* **Action 2 (Correlation Audit):** Compute the correlation coefficient (Pearson and distance correlation) between the classifier output score $y_{\text{ML}}$ and $m_{4\ell}$ on background-only simulation.
* **Action 3 (Sideband Smoothness Test):** Perform a Kolmogorov-Smirnov test and residual analysis comparing the shape of the background $m_{4\ell}$ distribution before and after the ML selection cut in the sidebands $m_{4\ell} \in [70, 115] \cup [130, 180]\text{ GeV}$.

### 3.2 Protocol B: Systematics-Aware Evaluation (`RSK-STAT-01`)
High-energy physics sensitivity is governed by the profile likelihood ratio $\lambda(\mu)$:

$$\lambda(\mu) = \frac{\mathcal{L}(\mu, \hat{\hat{\boldsymbol{\theta}}})}{\mathcal{L}(\hat{\mu}, \hat{\boldsymbol{\theta}})}$$

where $\boldsymbol{\theta}$ represents the vector of nuisance parameters corresponding to systematic uncertainties (e.g., luminosity uncertainty $2.5\%$, lepton identification/isolation scale factor uncertainties $1\text{--}3\%$, background cross section uncertainties $5\text{--}15\%$, and shape variations).

* **Action 1:** Include Gaussian/log-normal constraint terms $p(\tilde{\theta}_i | \theta_i)$ for all relevant nuisance parameters in both Track A and Track B likelihood functions.
* **Action 2:** Compare the expected significance $Z$ with and without systematics:
  $$Z_{\text{stat-only}} \quad \text{vs} \quad Z_{\text{stat+syst}}$$
* **Action 3:** If Track B achieves $\Delta Z_{\text{stat-only}} = +10\%$ but $\Delta Z_{\text{stat+syst}} \le 0\%$, the ML intervention will be formally documented as having failed under realistic experimental conditions.

---

## 4. Risk Review & Escalation Procedure

1. **Phase Gate Reviews:** At the conclusion of each phase (from Phase 2 to Phase 17), the Risk Register is formally updated.
2. **`REQUIRES VERIFICATION` Items:** Any assumption marked with `REQUIRES VERIFICATION` that is invalidated during data inspection immediately triggers a risk review and methodological update.
3. **Escalation Trigger:** If a HIGH-severity risk cannot be mitigated within the planned phase, work on downstream phases is paused until a fallback approach is validated.
