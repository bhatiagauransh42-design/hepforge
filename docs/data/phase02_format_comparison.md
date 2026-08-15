# HEPForge Phase 2 — Data Format Comparison & Evaluation

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-FMT`  
**Status:** Completed / Baseline Defined  
**Scope:** CMS Open Data Formats (AOD, MiniAOD/NanoAOD, Derived ROOT Ntuples, Educational CSVs, Event Displays)  

---

## 1. Overview of Evaluated Data Tiers

Data collected by the CMS detector and simulated in Monte Carlo production undergoes multiple tiers of reconstruction, filtering, and reduction. Choosing the appropriate data format for HEPForge requires balancing scientific fidelity, feature granularity for machine learning, computational feasibility, and reproducible execution.

```
+-------------------------------------------------------------------------------+
| Tier 1: RAW Data (Detector Digis, Hits) [~1-2 MB/event]                       |
|   --> Not public for all runs; massive volume; uncalibrated.                  |
+-------------------------------------------------------------------------------+
                                      |
                                      v
+-------------------------------------------------------------------------------+
| Tier 2: AOD / AODSIM (Analysis Object Data) [~400 kB/event, >30 TB total]     |
|   --> Full reconstructed tracks, PF candidates, clusters, vertices.          |
+-------------------------------------------------------------------------------+
                                      |
                                      v
+-------------------------------------------------------------------------------+
| Tier 3: Reduced NanoAOD / Ntuples [~1-5 kB/event, ~10-50 GB total]           |
|   --> Per-event lepton/jet/MET vectors, quality flags, triggers.              |
+-------------------------------------------------------------------------------+
                                      |
                                      v
+-------------------------------------------------------------------------------+
| Tier 4: Derived 4-Lepton Analysis Trees [~0.1 kB/event, ~2.5 GB total]        |
|   --> Skimmed 4-lepton events with complete kinematics, isolation, angles.    |
+-------------------------------------------------------------------------------+
                                      |
                                      v
+-------------------------------------------------------------------------------+
| Tier 5: Educational CSVs & Event Displays [<100 MB total]                     |
|   --> Pre-filtered candidates; zero flexibility; severe selection bias.       |
+-------------------------------------------------------------------------------+
```

---

## 2. Detailed Format Analysis

### 2.1 AOD / AODSIM (Analysis Object Data)
* **Physics Content:** Full collection of reconstructed tracks, Particle Flow (PF) candidates, calorimeter clusters, primary/secondary vertices, muon segments, electron GSF tracks, missing transverse energy ($E_T^{\text{miss}}$), and full TriggerResults objects.
* **Reconstruction Level:** Full offline reconstruction performed with `CMSSW_5_3_X`. Raw hits are converted into physical object collections, but no high-level candidate pairing or channel-specific skimming has occurred.
* **Analysis Flexibility:** **Maximum.** Allows custom lepton identification criteria, re-clustering of particle-flow isolation cones, custom photon-recovery for Final State Radiation (FSR), and novel vertex-fitting algorithms.
* **Storage Footprint:** Extremely large ($> 30\text{ TB}$ for full 2012 Run B+C collision data + full background MC samples).
* **Computational Complexity:** Very high. Requires legacy `CMSSW_5_3_32` running inside Scientific Linux CERN 6 (SLC6) / CentOS 7 virtual machines or Docker containers with CVMFS access to CMS condition databases and calibration global tags (`FT53_V21A_AN6`).
* **Scientific Limitations:** High barrier to entry; requires distributed batch computing or high-throughput computing (HTCondor) to process raw trillions of events.
* **ML Suitability:** **Very High (Theoretical) / Low (Practical).** While every low-level feature is available, extracting them from 30 TB of AODs requires weeks of heavy computing.

### 2.2 Reduced NanoAOD / Slimmed Ntuples
* **Physics Content:** Flat array structure containing 4-vectors of identified leptons (electrons, muons), jets, MET, summary isolation values, charge, and trigger passing bits.
* **Reconstruction Level:** Lepton identification and standard isolation algorithms have been pre-computed and stored as columnar arrays.
* **Analysis Flexibility:** **Moderate.** Candidate pairing ($Z_1, Z_2, 4\ell$), kinematic selections, and custom mass windows can be performed freely in Python (`uproot`, `awkward-array`) or ROOT `RDataFrame`. Custom track-level re-isolation is restricted.
* **Storage Footprint:** Moderate ($\approx 10\text{--}50\text{ GB}$).
* **Computational Complexity:** Low to Moderate. Easily processed in standard modern Python 3.10+ environments without legacy CMSSW VM overhead.
* **Scientific Limitations:** Low-level detector hits and unassociated tracks are discarded.
* **ML Suitability:** **High.** Provides all necessary kinematic, topological, and isolation variables for tabular BDTs and deep neural networks.

### 2.3 Derived 4-Lepton Analysis ROOT Files (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`)
* **Physics Content:** Contains pre-skimmed 4-lepton candidate events extracted from the full AOD collision and simulation samples using the official CMS CMSSW analyzer (`demoanalyzer_cfg_level3data.py` / `demoanalyzer_cfg_level3MC.py`). Retains complete 4-lepton kinematics ($p_T, \eta, \phi, m$), individual lepton 4-momenta, charges, Particle Flow relative isolation ($I_{\text{rel}}$), 3D impact parameter significance ($\text{SIP}_{3D}$), 5 Collins-Soper helicity angles, and full cross-section event weights.
* **Reconstruction Level:** Lepton identification, vertex association, and $4\ell$ candidate building are fully computed, but **no tight cut-based filtering or mass-window restrictions have been permanently applied** to the underlying tree branches.
* **Analysis Flexibility:** **High for Selection & Inference.** HEPForge can independently apply custom rectangular cuts (Track A) or extract feature matrices for BDT/DNN classifiers (Track B), optimize decision thresholds, and perform profile likelihood fits.
* **Storage Footprint:** Compact ($\approx 2.5\text{ GB}$ across all 24 data/MC ROOT files).
* **Computational Complexity:** Very Low. Can be analyzed locally in seconds using `uproot`, `pandas`, `awkward`, `PyTorch`, `xgboost`, and `scikit-learn`.
* **Scientific Limitations:** Pre-selection acceptance filter requires at least 4 reconstructed leptons ($p_T > 5\text{--}7\text{ GeV}$). Cannot study 0-to-3 lepton topologies or non-lepton Higgs channels ($H \to \gamma\gamma$, $H \to b\bar{b}$).
* **ML Suitability:** **Excellent.** Tailor-made for comparative multivariate studies. Features represent the exact physical variables used in published CMS Higgs papers.

### 2.4 Educational CSV / Kaggle-Style Datasets
* **Physics Content:** Severely simplified tabular CSVs containing only basic columns ($m_{4\ell}$, run number, event number, basic lepton $p_T$).
* **Reconstruction Level:** Fully pre-filtered and pre-selected.
* **Analysis Flexibility:** **Zero.** Cannot alter pairing logic, test alternative isolation definitions, or benchmark cut-based versus ML selections.
* **Storage Footprint:** Minimal ($< 50\text{ MB}$).
* **Computational Complexity:** Trivial.
* **Scientific Limitations:** Reducible background simulations and detailed systematic uncertainty weights are completely stripped.
* **ML Suitability:** **Unsuitable for Research.** Overly simplistic; induces severe selection bias and precludes realistic profile likelihood fits.

### 2.5 Event-Display Collections (JSON / IG Formats)
* **Physics Content:** Visual coordinate representations of tracks and calorimeter towers for a handful of pre-selected Higgs candidate events (e.g. 2012 Run B/C display events).
* **Reconstruction Level:** Fixed display coordinates.
* **Analysis Flexibility:** **None.**
* **Scientific Limitations:** Non-statistical sample ($N \sim 20$ events). Strictly qualitative.
* **ML Suitability:** **Completely Unsuitable.**

---

## 3. Comprehensive Format Evaluation Matrix

| Evaluation Dimension | Tier 2: AOD / AODSIM | Tier 3: Reduced NanoAOD | Tier 4: Derived 4l Ntuples (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`) | Tier 5: Educational CSVs |
| :--- | :--- | :--- | :--- | :--- |
| **Physics Fidelity** | $\star\star\star\star\star$ (Complete) | $\star\star\star\star$ (High) | $\star\star\star\star$ (High) | $\star\star$ (Minimal) |
| **Lepton Kinematics** | Full 4-vectors | Full 4-vectors | Full 4-vectors ($p_T, \eta, \phi, E$) | Basic ($p_T, \eta$) only |
| **Isolation & Vertex Variables** | Track & PF raw sums | Summary isolation | Exact $I_{\text{rel}}$ & $\text{SIP}_{3D}$ | Absent or binary flag |
| **Angular Observables** | Manually computed | Manually computed | Pre-computed Collins-Soper angles | Absent |
| **Background Simulation Completeness** | All MC processes | Key MC processes | Full $ZZ, DY, t\bar{t}, WZ$ samples | Absent or merged |
| **Storage Requirement** | $> 30\text{ TB}$ | $\approx 20\text{ GB}$ | $\approx 2.5\text{ GB}$ | $< 50\text{ MB}$ |
| **Software Overhead** | CMSSW VM + CVMFS | ROOT / Python | Python / ROOT / SciPy | Plain Python |
| **Processing Time per Pass** | Days to weeks | Minutes to hours | Seconds | Milliseconds |
| **Reproducibility Across Workstations** | Low (Heavy VM dependencies) | Moderate | **Maximum (Standalone portable)** | High (but invalid science) |
| **ML Feature Engineering Capability** | Unbounded | High | **Optimal (Standardized features)** | Severely restricted |
| **Profile Likelihood Fit Compatibility** | Full | Full | **Full (Preserves MC event weights)** | Incompatible |

---

## 4. Conclusion & Format Selection

* **Educational CSVs and Event Displays** are formally rejected due to lack of background modeling, absence of isolation/angular features, and severe pre-selection bias.
* **Full AOD Datasets** provide maximum theoretical flexibility but impose an unnecessary $>30\text{ TB}$ storage and legacy CMSSW execution barrier without providing additional discriminating variables beyond what is already captured in standardized ntuples.
* **Derived 4-Lepton Analysis Trees (Tier 4 / DOI: `10.7483/OPENDATA.CMS.JKB8.D634`)** are selected as the primary scientific dataset format for HEPForge. They retain all genuine physical observables (lepton kinematics, particle-flow isolation, impact parameter significance, Collins-Soper decay angles, and luminosity scale weights) while enabling rapid, fully reproducible, workstation-accessible ML training and profile-likelihood statistical inference.
