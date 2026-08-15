# HEPForge Phase 2 — Research Limitations & Mitigations

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-LIM`  
**Status:** Completed / Baseline Defined  
**Scope:** Analytical, Computational & Experimental Data Boundaries  

---

## 1. Overview

Transparent documentation of scientific limitations is a mandatory requirement for high-energy physics research. This document cataloges all structural, experimental, and computational limitations associated with using CMS Open Data for the HEPForge investigation, along with their scientific consequences and concrete mitigations.

---

## 2. Comprehensive Limitations Register

| Limitation ID | Category | Nature of Limitation & Origin | Scientific Consequence | Proactive Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| `LIM-DATA-01` | Public Data Scope | **Partial Integrated Luminosity Release:** CMS Open Data releases typically provide a validated subset of collision data ($\approx 50\%$ of Run 1 data, corresponding to $\approx 11.6\text{ fb}^{-1}$ at $8\text{ TeV}$ for 2012 Run B+C, rather than the full $19.7\text{ fb}^{-1}$). | Total observed candidate event counts in collision data will be roughly half of the full CMS publication. | Scale Monte Carlo simulation weights exactly to the certified Open Data luminosity ($\int \mathcal{L} dt = 11.6\text{ fb}^{-1}$). Focus primary conclusions on *expected* statistical sensitivity rather than absolute observed signal count. |
| `LIM-DATA-02` | Format | **Pre-Skimmed 4-Lepton Acceptance:** Derived ntuples (DOI `10.7483/OPENDATA.CMS.JKB8.D634`) require at least four reconstructed leptons with loose acceptance ($p_T > 5\text{--}7\text{ GeV}$). | Cannot evaluate ultra-loose 2-lepton or 3-lepton events for data-driven fake-rate matrix methods directly from the derived ntuple. | Use the large simulated Drell-Yan and $t\bar{t}$ MC collections provided in the 24-file collection to model fake lepton kinematics and parameterize reducible background shapes. |
| `LIM-DET-01` | Detector Conditions | **Proprietary Alignment & Condition Databases:** Full run-by-run tracker alignment and fine-grained channel status maps are internal CMS tools not easily executable outside CVMFS. | Minor residual uncertainties in absolute lepton momentum scale ($< 0.5\%$). | Incorporate a standard $\pm 1\%$ lepton energy scale systematic uncertainty directly into the profile likelihood fit. |
| `LIM-STAT-01` | Systematics | **Limited Public Systematics Covariance:** Detailed correlation matrices for experimental nuisance parameters across all $\eta\text{--}p_T$ bins are not fully published in public ntuples. | Cannot execute a 100-nuisance-parameter shape morphing fit identical in every detail to internal CMS collaboration tools. | Construct a robust, publication-aligned profile likelihood model incorporating the dominant systematic uncertainties: luminosity ($\pm 2.5\%$), lepton identification/isolation ($\pm 2.0\%$), and theoretical cross sections ($\pm 5\text{--}15\%$). |
| `LIM-MC-01` | Background MC | **Finite Simulation Statistics in $Z+\text{jets}$ Tail:** The extreme rejection factor against fake leptons in $Z+\text{jets}$ leaves few unweighted MC events surviving tight isolation in the signal window. | High Poisson statistical uncertainty on raw MC counts for reducible background in the signal peak. | Fit smooth parametric probability density functions (PDFs) to sidebands ($m_{4\ell} \in [70, 115] \cup [130, 180]\text{ GeV}$) to constrain background yields in the signal region without relying on raw bin counts. |
| `LIM-COMP-01` | Computation | **Workstation Hardware Bounds:** Execution is designed for modern standalone workstations / laptops rather than large HTCondor grid clusters. | Processing 30 TB of raw AODs is unfeasible; analysis must operate on streamlined, highly efficient data structures. | Adopt the standardized 2.5 GB derived ROOT ntuple collection (DOI `10.7483/OPENDATA.CMS.JKB8.D634`), which enables instantaneous processing via `uproot`, `awkward-array`, and `scikit-learn` without sacrificing physical observables. |
| `LIM-LEAC-01` | Software | **CMSSW Version Obsolescence:** Full reconstruction of raw AODs requires `CMSSW_5_3_32` on Scientific Linux CERN 6 (SLC6), which is obsolete and incompatible with modern Python 3/ML stacks. | Mixing CMSSW C++ and modern PyTorch/XGBoost creates heavy virtual machine container friction. | Decouple data ingestion from ML modeling by utilizing standard columnar arrays and modern Python analysis ecosystems. |

---

## 3. Impact on the Central Research Question

Importantly, none of the documented limitations compromise the integrity or validity of the central research question:

> *"Can machine-learning-assisted event selection improve the statistical sensitivity of an independent Higgs boson analysis in the $H \to ZZ^{(*)} \to 4\ell$ channel using CMS Open Data, compared with a conventional physics-motivated cut-based analysis?"*

Because both Track A (Classical) and Track B (ML-Assisted) are subjected to the exact same dataset, the exact same luminosity scaling, and the exact same systematic parameterizations, the **relative performance comparison ($\Delta \mathcal{S} = \mathcal{S}_{\text{ML}} - \mathcal{S}_{\text{Classical}}$)** is completely controlled and mathematically rigorous.
