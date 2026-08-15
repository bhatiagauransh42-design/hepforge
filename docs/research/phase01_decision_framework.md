# HEPForge Phase 1 — Research Decision Framework & Phase Dependency Map

**Project Name:** HEPForge  
**Phase:** 01 — Research Definition, Hypotheses & Experimental Design  
**Document ID:** `DOC-RES-01-DEC`  
**Status:** Completed / Baseline Defined  
**Scope:** High-Energy Physics (Collider Phenomenology & Data Analysis)  

---

## 1. Scientific Neutrality & Acceptable Negative Outcomes

A fundamental tenet of HEPForge is strict **Scientific Neutrality**. The project is designed to rigorously test whether machine-learning-assisted selection enhances physics sensitivity, **not** to confirm a predetermined preference for ML.

Every possible outcome is considered scientifically valuable and publishable:

```
+--------------------------------------------------------------------------------------------------+
|                              SCIENTIFIC OUTCOME SPECTRUM                                         |
+---+---------------------------------------------------------+------------------------------------+
| # | Physical / Methodological Outcome                       | Scientific Interpretation          |
+---+---------------------------------------------------------+------------------------------------+
| 1 | ML significantly improves statistical sensitivity.       | Successful multivariate gain.      |
| 2 | ML improves classification but NOT sensitivity.         | Decoupling of ML metrics & physics.|
| 3 | ML provides only marginal / negligible improvement.     | Physics cuts are near-optimal.     |
| 4 | ML provides no improvement (matches baseline).          | Cut-based selection sufficient.    |
| 5 | ML advantage disappears under systematic uncertainties.  | Fragile multivariate feature set.  |
| 6 | Simpler ML (shallow BDT) matches/outperforms deep NN.   | Low tabular complexity regime.     |
| 7 | Classical physics selection outperforms ML.             | Overtraining / mass distortion.    |
+---+---------------------------------------------------------+------------------------------------+
```

None of these outcomes constitutes a "project failure". Reporting that ML does not improve sensitivity under realistic systematic uncertainties is an important, high-impact scientific result that prevents wasted computational effort and flawed analysis strategies.

---

## 2. Research Decision Tree

The progression through analysis phases is governed by explicit, falsifiable decision criteria:

```mermaid
graph TD
    P1[Phase 1: Research Definition] --> P2[Phase 2: Physics Foundation]
    P2 --> P3[Phase 3: Dataset Ingestion]
    
    P3 --> D_Data{Dataset & MC<br/>Adequate?}
    D_Data -- No --> D_FixData[Revise Dataset Strategy /<br/>Re-evaluate Open Data Scope]
    D_FixData --> P3
    D_Data -- Yes --> P4[Phase 4: Exploratory Analysis]
    
    P4 --> P5[Phase 5: Object Reconstruction & Calibration]
    P5 --> P6[Phase 6: Background Characterization]
    P6 --> P7[Phase 7: Classical Baseline Selection]
    
    P7 --> D_Base{Classical Baseline<br/>Reproducible?}
    D_Base -- No --> D_FixBase[Debug Lepton ID/ISO & Pairing Cuts]
    D_FixBase --> P7
    D_Base -- Yes --> P8[Phase 8: Higgs Mass Spectrum Modeling]
    
    P8 --> P9[Phase 9: Statistical Inference Engine]
    P9 --> P10[Phase 10: Feature Engineering]
    P10 --> P11[Phase 11: Machine Learning Models]
    
    P11 --> D_ML1{ML Improves<br/>Classification Level 1?}
    D_ML1 -- No --> D_DiagML[Diagnose Features / Architecture / Hyperparameters]
    D_DiagML --> P11
    D_ML1 -- Yes --> P12[Phase 12: Model Interpretability & Attribution]
    
    P12 --> P13[Phase 13: Classical vs ML Comparison]
    P13 --> D_ML3{ML Improves<br/>Stat-Only Sensitivity?}
    D_ML3 -- No --> R_NoGain[Document Negative Result:<br/>ML classification fails to translate to sensitivity]
    D_ML3 -- Yes --> P14[Phase 14: Systematic Uncertainties]
    
    P14 --> D_Syst{ML Advantage<br/>Survives Systematics?}
    D_Syst -- No --> R_SystFail[Document Result:<br/>ML gains eliminated by systematic uncertainties]
    D_Syst -- Yes --> P15[Phase 15: Robustness & Reproducibility]
    
    P15 --> P16[Phase 16: Advanced Research / Generalization]
    R_NoGain --> P15
    R_SystFail --> P15
    P16 --> P17[Phase 17: Scientific Synthesis & Final Paper]
```

### Detailed Branching Logic:

1. **Dataset Integrity Check (Phase 3 Gate):**
   * *Condition:* Are required lepton branches, trigger masks, and MC samples present and uncorrupted?
   * *Pass:* Advance to Exploratory Analysis (Phase 4).
   * *Fail:* Revise data source, adjust scope to available objects, or implement proxy variables.
2. **Classical Baseline Check (Phase 7 Gate):**
   * *Condition:* Does Track A produce expected $Z \to 2\ell$ mass peaks, clean $ZZ \to 4\ell$ candidate events, and expected background rejection?
   * *Pass:* Advance to Spectrum Modeling (Phase 8).
   * *Fail:* Debug reconstruction, calibration, and cut implementations before any ML development.
3. **ML Classification Gate (Phase 11 Gate):**
   * *Condition:* Does Track B achieve $\text{ROC-AUC} > \text{ROC-AUC}_{\text{cuts}}$ on out-of-fold validation sets without overfitting ($\Delta \text{AUC}_{\text{train-val}} < 0.05$)?
   * *Pass:* Advance to Interpretability (Phase 12).
   * *Fail:* Investigate feature engineering and model capacity. If no gain is possible, document Level-1 limitation.
4. **Statistical Sensitivity Translation Gate (Phase 13 Gate):**
   * *Condition:* Does Track B achieve $Z_{\text{ML}} > Z_{\text{Classical}}$ in the profile likelihood fit (statistical-only)?
   * *Pass:* Advance to Systematic Uncertainties (Phase 14).
   * *Fail:* Formally conclude that Level-1 classification gains do not translate into Level-3 sensitivity (validate $H_2$, refute $H_5$). Proceed to Phase 15.
5. **Systematics Resilience Gate (Phase 14 Gate):**
   * *Condition:* Does $\Delta Z = Z_{\text{ML}} - Z_{\text{Classical}} > 0$ remain positive and statistically significant when all nuisance parameters are profiled?
   * *Pass:* Validate $H_1$ (ML provides robust sensitivity improvement). Advance to Robustness (Phase 15).
   * *Fail:* Conclude that ML improvements are nullified by systematic vulnerability. Proceed to Phase 15.

---

## 3. End-to-End Phase Dependency Map (Phases 1 – 17)

The HEPForge research program is organized into 17 sequential, milestone-gated phases:

| Phase | Phase Name | Primary Objectives & Activities | Input Required from Preceding Phase | Deliverable / Output Produced |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1** | **Research Question & Design** | Define scientific question, PICOS framework, hypotheses ($H_0\text{--}H_5$), risk register, and evaluation levels. | Project Charter & Requirements | `docs/research/` foundation, Phase 1 Report. |
| **Phase 2** | **Physics Foundation** | Formalize SM Higgs Lagrangian, $H \to ZZ^* \to 4\ell$ kinematics, angular observables, and background phenomenology. | Phase 1 Research Scope | Kinematic formulation, theoretical cross-section references. |
| **Phase 3** | **Dataset Investigation** | Ingest CMS Open Data, inspect NanoAOD/AOD schemas, verify luminosity, triggers, and MC sample metadata. | Phase 2 Physics Requirements | Dataset validation report, verified branch schema. |
| **Phase 4** | **Exploratory Data Analysis** | Analyze single/double lepton distributions, validate detector acceptance, inspect pileup and missing $E_T$. | Phase 3 Ingested Data | EDA report, Data/MC sanity check plots. |
| **Phase 5** | **Object Reconstruction & Calibration** | Implement lepton momentum corrections, FSR photon recovery, $Z_1/Z_2$ pairing logic, and isolation algorithms. | Phase 4 Ingested Collections | Calibrated $4\ell$ candidate builder module. |
| **Phase 6** | **Background Characterization** | Measure and model irreducible $ZZ^*$ and reducible $Z+\text{jets}, t\bar{t}$ backgrounds in control and sideband regions. | Phase 5 Reconstructed Objects | Background estimation & composition report. |
| **Phase 7** | **Classical Baseline Selection** | Implement standard rectangular cut-based selection (Track A) and compute baseline yields and purity. | Phase 5 Candidates, Phase 6 Backgrounds | Frozen Track A selection benchmark & event yields. |
| **Phase 8** | **Higgs Mass Spectrum Modeling** | Parameterize signal (Double Crystal Ball) and background (polynomial/Bernstein/empirical) shapes in $m_{4\ell}$. | Phase 7 Selected Events | Parametric PDF models for signal and background. |
| **Phase 9** | **Statistical Inference Engine** | Build profile likelihood ratio framework, asymptotic significance ($Z_\sigma$), and signal strength ($\mu$) estimators. | Phase 8 PDF Models | Validated statistical inference and limit-setting engine. |
| **Phase 10** | **Feature Engineering for ML** | Extract 1D/2D kinematics, helicity angles, isolation variables; apply mass-decorrelation and normalization. | Phase 5 Calibrated Objects | Curated, mass-decorrelated feature matrix $\mathbf{X}$. |
| **Phase 11** | **Machine Learning Models** | Train and optimize BDT (XGBoost/LightGBM) and DNN architectures under strict $K$-fold cross-validation. | Phase 10 Feature Matrices | Trained ML models, ROC/PR curves, optimal score thresholds. |
| **Phase 12** | **Model Interpretability** | Compute SHAP attribution values, permutation importance, and verify physical consistency of decision boundaries. | Phase 11 Trained Models | Interpretability report, feature ranking, physics audits. |
| **Phase 13** | **Classical vs ML Comparison** | Run Track A and Track B through identical statistical inference pipeline (Level 1, Level 2, Level 3). | Phase 7 Baseline, Phase 11 ML Selection, Phase 9 Engine | Comprehensive comparative evaluation report (stat-only). |
| **Phase 14** | **Systematic Uncertainties** | Parameterize experimental and theoretical nuisance parameters into likelihood fit; evaluate systematic impact. | Phase 13 Comparative Models | Systematics-profiled sensitivity comparison ($\Delta Z_{\text{syst}}$). |
| **Phase 15** | **Robustness & Stability** | Evaluate seed stability, $K$-fold variance, architecture dependence, and open-source reproducibility. | Phase 13 & 14 Results | Robustness verification report & stability bounds. |
| **Phase 16** | **Advanced Research & Extension** | Explore advanced architectures (e.g., Graph Neural Networks, Attention models) or multi-class classification if motivated. | Phase 15 Validated Pipeline | Advanced methods report / exploratory extensions. |
| **Phase 17** | **Scientific Synthesis & Final Paper** | Synthesize all findings, draw final conclusions regarding $H_0\text{--}H_5$, and author final research monograph. | All Preceding Phase Outputs | Final Scientific Publication / Project Monograph. |

---

## 4. Phase Exit and Entry Gates

To maintain strict scientific discipline, the following rules govern phase transitions:
1. **Strict Forward Progression:** A phase cannot be marked complete until all specified deliverables, validation checks, and documentation are authored and verified.
2. **Explicit Verification of Assumptions:** If a downstream phase relies on an assumption marked `REQUIRES VERIFICATION`, that assumption must be tested at the beginning of the respective phase before building subsequent modules.
3. **No Retroactive Metric Optimization:** Evaluation metrics (Levels 1–5) and statistical formulas defined in Phases 1, 8, and 9 cannot be retroactively modified in Phase 13/14 to force a positive ML outcome.
