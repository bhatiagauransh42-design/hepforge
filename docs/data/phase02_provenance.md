# HEPForge Phase 2 — Data Provenance, Lineage & Metadata Architecture

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-PROV`  
**Status:** Completed / Baseline Defined  
**Scope:** Data/MC Lineage, Separation Protocol, Metadata Schema & Citation Standards  

---

## 1. Data/MC Separation & Lineage Framework

To maintain absolute scientific traceability and prevent cross-contamination between experimental collision data, simulated signal/background samples, derived training sets, and model predictions, HEPForge enforces a strict **6-Tier Provenance Architecture**:

```
+---------------------------------------------------------------------------------------------------+
| TIER 1: RAW OPEN DATA SOURCES (CERN Open Data Portal / DOIs)                                      |
|  - Real Collision Datasets (DoubleMuParked, DoubleElectron 2011/2012)                             |
|  - Signal MC (SMHiggsToZZTo4L_M-125_8TeV)                                                         |
|  - Background MC (ZZTo4L, DYJetsToLL, TTJets, WZJets)                                             |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
| TIER 2: DERIVED INGESTION & CALIBRATED ARRAYS                                                     |
|  - Unpacked ROOT TTrees (DOI: 10.7483/OPENDATA.CMS.JKB8.D634)                                    |
|  - Validated Event Branches & Standardized Calibration Tables                                     |
+---------------------------------------------------------------------------------------------------+
                                                  |
                         +------------------------+------------------------+
                         |                                                 |
                         v                                                 v
+-------------------------------------------------+ +-----------------------------------------------+
| TIER 3A: SIMULATION SAMPLES (MC)                | | TIER 3B: REAL DATA SAMPLES (COLLISION)        |
|  - Signal: Label = 1, GenWeights, LumiScale     | |  - Label = UNLABELED / BLINDED IN SIGNAL REGION|
|  - Background: Label = 0, GenWeights, LumiScale | |  - Unblinded Sidebands for Data/MC validation  |
+-------------------------------------------------+ +-----------------------------------------------+
                         |                                                 |
                         v                                                 v
+-------------------------------------------------+ +-----------------------------------------------+
| TIER 4: ML PARTITIONS (Cross-Validation Folds)  | | TIER 4B: CLASSICAL BENCHMARK SAMPLES          |
|  - Train Folds (MC Only)                        | |  - Baseline Pre-selected Candidates           |
|  - Validation Folds (MC Only)                   | |  - Symmetrical Event Collections              |
|  - Blind Test Folds (MC & Unblinded Data)       | |                                               |
+-------------------------------------------------+ +-----------------------------------------------+
                         |                                                 |
                         v                                                 v
+---------------------------------------------------------------------------------------------------+
| TIER 5: MODEL OUTPUTS & INFERENCE MATRICES                                                        |
|  - ML Classifier Prediction Scores (y_pred)                                                       |
|  - Optimal Significance Thresholds                                                                |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
| TIER 6: STATISTICAL TEST ARTIFACTS & SENSITIVITY ESTIMATES                                        |
|  - Profile Likelihood Ratio Curves, Expected Discovery Significance (Z_sigma), Limits             |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Strict Separation Protocols

1. **Zero Data in ML Training:** Machine learning models (Track B) must **never** be trained on real collision data. ML training is strictly restricted to simulated Monte Carlo samples (Signal MC and Background MC).
2. **Blinding Protocol:** Collision data in the signal invariant mass window ($118 < m_{4\ell} < 130\text{ GeV}$) must remain blinded during feature selection, model hyperparameter tuning, and decision threshold optimization. Unblinding occurs only at final statistical evaluation.
3. **Partition Isolation:** Preprocessing scalers (e.g., standard scalers, quantile transformers) must be fitted solely on training partitions to prevent information leakage into validation or test folds.

---

## 3. Standardized Provenance Metadata Schema

Every dataset artifact processed or generated by HEPForge is assigned a unique metadata record formatted according to the following schema:

```yaml
dataset_id: "CMS-2012-HZZ4L-DERIVED-SIG-125"
source: "CERN Open Data Portal"
cern_record: "5500 / 5603"
doi: "10.7483/OPENDATA.CMS.JKB8.D634"
dataset_path: "rootfiles/Higgs4L12.root"
version: "1.0.0"
year: 2012
collision_energy: "8 TeV"
data_tier: "Derived ROOT Ntuple"
data_type: "Signal MC"
event_count: 299973
file_count: 1
size_bytes: 142857140
luminosity_scale_fb: 11.58
generator: "POWHEG-BOX v1 + PYTHIA 6.426"
detector_simulation: "Geant4 (CMS Full Simulation Summer12_DR53X-PU_S10_START53_V7A-v1)"
cmssw_release: "CMSSW_5_3_32"
global_tag: "START53_V7A"
cross_section_pb: 0.00276
branching_ratio: 0.000125
processing_script: "demoanalyzer_cfg_level3MC.py"
license: "Creative Commons CC0 1.0 Universal Public Domain Dedication"
citation: "CMS Collaboration (2017). Root files for Higgs-to-four-lepton analysis example using 2011-2012 data. CERN Open Data Portal. DOI:10.7483/OPENDATA.CMS.JKB8.D634"
retrieval_date: "2026-08-16"
notes: "Primary signal benchmark sample for 4e, 4mu, and 2e2mu channels at mH=125 GeV."
```

---

## 4. Licensing, Citation & Open Science Compliance

### 4.1 CERN Open Data Licensing
All data released on the CERN Open Data Portal are placed in the public domain under the **Creative Commons CC0 1.0 Universal Public Domain Dedication** (`CC0 1.0`). Users are free to copy, modify, distribute, and perform work based on the data without asking permission.

### 4.2 Required Citation Standards
In accordance with open science practices and CERN Open Data terms of use, all HEPForge publications, reports, and code repositories will formally cite the source datasets:

* **Collision Data:**
  * CMS Collaboration (2017). *DoubleMuParked primary dataset in AOD format from Run of 2012B*. CERN Open Data Portal. DOI: `10.7483/OPENDATA.CMS.J2KG.KB66`.
  * CMS Collaboration (2017). *DoubleElectron primary dataset in AOD format from Run of 2012B*. CERN Open Data Portal. DOI: `10.7483/OPENDATA.CMS.7MNT.J4N6`.
* **Standardized 4-Lepton Analysis Collection:**
  * CMS Collaboration (2017). *Root files for Higgs-to-four-lepton analysis example using 2011-2012 data*. CERN Open Data Portal. DOI: `10.7483/OPENDATA.CMS.JKB8.D634`.
* **CMS Original Discovery Papers:**
  * CMS Collaboration (2012). *Observation of a new boson at a mass of 125 GeV with the CMS experiment at the LHC*. *Phys. Lett. B* 716, 30–61. DOI: `10.1016/j.physletb.2012.08.021`.
  * CMS Collaboration (2013). *Measurement of the properties of a Higgs boson in the four-lepton final state*. *Phys. Rev. D* 89, 092007. DOI: `10.1103/PhysRevD.89.092007`.

### 4.3 Mandatory Disclaimer
All scientific documents produced by HEPForge include the explicit disclaimer:
> *"The results presented in this work are based on publicly available data released by the CMS Collaboration on the CERN Open Data Portal. CMS and CERN bear no responsibility for the scientific interpretation or conclusions drawn in this independent study."*
