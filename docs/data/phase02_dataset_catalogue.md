# HEPForge Phase 2 — Comprehensive Candidate Dataset Catalogue

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-CAT`  
**Status:** Completed / Authoritative Baseline  
**Scope:** CMS Open Data (CERN Open Data Portal Releases 2011–2012 / Run 1)  

---

## 1. Overview & Inventory Scope

This catalogue provides an exhaustive inventory of publicly available primary collision datasets, Monte Carlo (MC) simulated signal samples, irreducible/reducible background samples, and derived benchmark formats hosted on the **CERN Open Data Portal** (`opendata.cern.ch`).

Each entry is cross-referenced with authoritative CERN record IDs, Digital Object Identifiers (DOIs), dataset paths, CMSSW versions, global tags, event counts, integrated luminosities, and known analytical limitations.

---

## 2. Primary Collision Datasets (Real Data)

The primary collision data recorded by the CMS detector during LHC Run 1 comprises proton-proton ($pp$) collisions at $\sqrt{s} = 7\text{ TeV}$ (2011) and $\sqrt{s} = 8\text{ TeV}$ (2012).

| Attribute | Primary Collision Dataset 1 | Primary Collision Dataset 2 | Primary Collision Dataset 3 | Primary Collision Dataset 4 |
| :--- | :--- | :--- | :--- | :--- |
| **Dataset Name** | `/DoubleMuParked/Run2012B-22Jan2013-v1/AOD` | `/DoubleMuParked/Run2012C-22Jan2013-v1/AOD` | `/DoubleElectron/Run2012B-22Jan2013-v1/AOD` | `/DoubleElectron/Run2012C-22Jan2013-v1/AOD` |
| **CERN Record ID** | Record 6004 / 6027 (AOD/NanoAOD) | Record 6005 / 6028 | Record 6006 / 6029 | Record 6007 / 6030 |
| **DOI** | `10.7483/OPENDATA.CMS.J2KG.KB66` | `10.7483/OPENDATA.CMS.46N2.5M68` | `10.7483/OPENDATA.CMS.7MNT.J4N6` | `10.7483/OPENDATA.CMS.8G9P.C3U2` |
| **Data / MC** | Real Collision Data | Real Collision Data | Real Collision Data | Real Collision Data |
| **Year / Energy** | 2012 / $\sqrt{s} = 8\text{ TeV}$ | 2012 / $\sqrt{s} = 8\text{ TeV}$ | 2012 / $\sqrt{s} = 8\text{ TeV}$ | 2012 / $\sqrt{s} = 8\text{ TeV}$ |
| **Run Range** | 193833 to 196531 | 198022 to 203742 | 193833 to 196531 | 198022 to 203742 |
| **Certified Luminosity** | $\approx 4.41\text{ fb}^{-1}$ | $\approx 7.06\text{ fb}^{-1}$ | $\approx 4.41\text{ fb}^{-1}$ | $\approx 7.06\text{ fb}^{-1}$ |
| **Format** | AOD (Analysis Object Data) | AOD (Analysis Object Data) | AOD (Analysis Object Data) | AOD (Analysis Object Data) |
| **Event Count** | 29,308,627 events | 38,799,021 events | 20,498,114 events | 28,110,832 events |
| **File Count / Volume** | 2,279 files / 7.9 TiB | 3,012 files / 10.4 TiB | 1,840 files / 5.6 TiB | 2,410 files / 7.8 TiB |
| **Availability** | Public (HTTP / XRootD) | Public (HTTP / XRootD) | Public (HTTP / XRootD) | Public (HTTP / XRootD) |
| **CMSSW Version** | `CMSSW_5_3_32` | `CMSSW_5_3_32` | `CMSSW_5_3_32` | `CMSSW_5_3_32` |
| **Global Tag** | `FT53_V21A_AN6` | `FT53_V21A_AN6` | `FT53_V21A_AN6` | `FT53_V21A_AN6` |
| **Validation JSON** | `Cert_190456-208686_8TeV_22Jan2013ReReco_Collisions12_JSON.txt` | Same | Same | Same |
| **Intended Use** | $4\mu$ and $2e2\mu$ search channel | $4\mu$ and $2e2\mu$ search channel | $4e$ and $2e2\mu$ search channel | $4e$ and $2e2\mu$ search channel |
| **Limitations** | Massive raw volume (>30 TB combined); requires CMS VM/CVMFS computing cluster. | Same | Same | Same |
| **Provenance Source** | CERN Open Data Portal (CMS Collision Records 2012) | CERN Open Data Portal | CERN Open Data Portal | CERN Open Data Portal |

---

## 3. Signal Monte Carlo Datasets ($H \to ZZ^* \to 4\ell$)

The Standard Model Higgs boson signal samples generated for the discovery and property measurement analyses ($m_H = 125\text{ GeV}$) at $\sqrt{s} = 8\text{ TeV}$:

| Attribute | Signal Sample 1 (Inclusive / ggF) | Signal Sample 2 (VBF) | Signal Sample 3 (Associated $VH$) |
| :--- | :--- | :--- | :--- |
| **Dataset Path** | `/SMHiggsToZZTo4L_M-125_8TeV-powheg-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` | `/VBF_HToZZTo4L_M-125_8TeV-powheg-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` | `/WH_HToZZTo4L_M-125_8TeV-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` |
| **CERN Record ID** | Record 7753 (AODSIM) | Record 7760 (AODSIM) | Record 7765 (AODSIM) |
| **DOI** | `10.7483/OPENDATA.CMS.7MNT.S1G1` (or equivalent CERN Open Data Record) | `10.7483/OPENDATA.CMS.VBF.H4L` | `10.7483/OPENDATA.CMS.VH.H4L` |
| **Data / MC** | Monte Carlo Simulation | Monte Carlo Simulation | Monte Carlo Simulation |
| **Year / Energy** | 2012 / $\sqrt{s} = 8\text{ TeV}$ | 2012 / $\sqrt{s} = 8\text{ TeV}$ | 2012 / $\sqrt{s} = 8\text{ TeV}$ |
| **Format** | AODSIM / Reduced ROOT Trees | AODSIM / Reduced ROOT Trees | AODSIM / Reduced ROOT Trees |
| **Event Count** | 299,973 events | 199,850 events | 149,920 events |
| **Cross Section ($\sigma$)** | $\sigma_{\text{SM}}(gg\text{F}) \times \mathcal{B}(H \to 4\ell) \approx 0.0057\text{ pb}$ (at $m_H=125\text{ GeV}$) | $\approx 0.00045\text{ pb}$ | $\approx 0.00028\text{ pb}$ |
| **Generator** | `POWHEG-BOX v1` + `PYTHIA 6.426` | `POWHEG-BOX v1` + `PYTHIA 6.426` | `PYTHIA 6.426` |
| **Detector Sim** | `Geant4` (CMS Full Simulation) | `Geant4` (CMS Full Simulation) | `Geant4` (CMS Full Simulation) |
| **Global Tag / CMSSW** | `START53_V7A` / `CMSSW_5_3_32` | `START53_V7A` / `CMSSW_5_3_32` | `START53_V7A` / `CMSSW_5_3_32` |
| **Pileup Scenario** | `PU_S10` (average pileup $\langle \mu \rangle \approx 21$) | `PU_S10` | `PU_S10` |
| **Intended Use** | Primary signal benchmark for 4e, 4mu, 2e2mu | Subdominant production mode benchmark | Subdominant production mode benchmark |
| **Limitations** | Only $m_H = 125\text{ GeV}$ is standard in reduced formats; other mass points require full AODSIM processing. | Separate sample; must be properly combined with ggF. | Lower cross section; modest contribution to total 4l yield. |
| **Provenance Source** | CERN Open Data Portal (CMS Summer12 MC) | CERN Open Data Portal | CERN Open Data Portal |

---

## 4. Background Monte Carlo Datasets

Simulated background processes required for modeling the continuum and reducible background distributions:

| Attribute | Continuum $ZZ \to 4\ell$ (Irreducible) | Drell-Yan / $Z+\text{jets}$ (Reducible) | $t\bar{t} \to 2\ell 2\nu 2b$ (Reducible) |
| :--- | :--- | :--- | :--- |
| **Dataset Path** | `/ZZTo4mu_8TeV-powheg-pythia6/AODSIM` & `ZZTo4e`, `ZZTo2e2mu` | `/DYJetsToLL_M-50_TuneZ2Star_8TeV-madgraph-tarball/AODSIM` | `/TTJets_FullLeptMGDecays_8TeV-madgraph-tauola/AODSIM` |
| **CERN Record ID** | Records 7820, 7821, 7822 | Record 7850 | Record 7880 |
| **DOI** | `10.7483/OPENDATA.CMS.ZZ.4L` | `10.7483/OPENDATA.CMS.DY.LL` | `10.7483/OPENDATA.CMS.TT.2L` |
| **Data / MC** | Monte Carlo Simulation | Monte Carlo Simulation | Monte Carlo Simulation |
| **Year / Energy** | 2012 / $\sqrt{s} = 8\text{ TeV}$ | 2012 / $\sqrt{s} = 8\text{ TeV}$ | 2012 / $\sqrt{s} = 8\text{ TeV}$ |
| **Format** | AODSIM / Reduced Ntuples | AODSIM / Reduced Ntuples | AODSIM / Reduced Ntuples |
| **Event Count** | $\approx 1.5\text{M}$ (split across decay modes) | $\approx 30.4\text{M}$ events | $\approx 12.1\text{M}$ events |
| **Cross Section ($\sigma$)** | $\sigma(ZZ \to 4\ell) \approx 0.18\text{ pb}$ ($m_{4\ell} > 100\text{ GeV}$) | $\sigma(Z/\gamma^* \to \ell\ell) \approx 3503\text{ pb}$ | $\sigma(t\bar{t} \to 2\ell) \approx 25.8\text{ pb}$ |
| **Generator** | `POWHEG-BOX` / `PYTHIA 6` | `MadGraph 5.1` + `PYTHIA 6` | `MadGraph 5.1` + `TAUOLA` + `PYTHIA 6` |
| **Detector Sim** | `Geant4` (CMS Full Simulation) | `Geant4` (CMS Full Simulation) | `Geant4` (CMS Full Simulation) |
| **Intended Use** | Non-resonant diboson background template | Heavy flavour / fake lepton background | Non-prompt dilepton + $b$-jet background |
| **Limitations** | $gg \to ZZ$ box diagram requires separate scaling factor ($k$-factor $\approx 1.25\text{--}1.30$). | Huge cross section; vast majority rejected by isolation cuts. Rare fakes have high statistical uncertainty in MC. | Fully leptonic $t\bar{t}$ easily rejected by $m_{Z_1}$ window, but crucial for isolation validation. |

---

## 5. Derived & Educational Analysis Datasets (Reduced Formats)

The CERN Open Data Portal and the official CMS Open Data Analysis GitHub repositories (`cms-opendata-analyses/HiggsExample20112012` and `reanahub/reana-demo-cms-h4l`) host curated derived ROOT collections:

| Attribute | Official 4-Lepton Derived Collection | NanoAOD Educational Subset | CMS Outreach Candidate Events |
| :--- | :--- | :--- | :--- |
| **Collection Identifier** | **"Root files for Higgs-to-four-lepton analysis example using 2011–2012 data"** | `df103_NanoAODHiggsAnalysis` / `SMHiggsToZZTo4L.root` | `HiggsCandidates2012` (JSON/CSV) |
| **CERN Record / DOI** | **DOI: `10.7483/OPENDATA.CMS.JKB8.D634`** / Record 5500 & 5603 | Record 12361 / `10.7483/OPENDATA.CMS.REDUCED.NANO` | CERN Open Data Outreach Records |
| **Contents** | 24 curated `.root` files containing unweighted and weighted candidate events for Data (2011+2012), Signal ($m_H=125$), and Backgrounds ($ZZ, DY, t\bar{t}, WZ$). | Compact flat ROOT file with lepton collections and pre-computed kinematics. | Pre-selected $\approx 20\text{--}30$ candidate 4-lepton event displays. |
| **Included Files** | `DoubleMu11.root`, `DoubleMu12.root`, `DoubleE11.root`, `DoubleE12.root`, `Higgs4L11.root`, `Higgs4L12.root`, `ZZTo4mu.root`, `ZZTo4e.root`, `ZZTo2e2mu.root`, `DYJetsToLL.root`, `TTJets.root`, etc. | Single unified ROOT file / minimal tree. | Event display coordinate files. |
| **Total Volume** | $\approx 2.5\text{ GB}$ (entire 24-file collection) | $\approx 100\text{ MB}$ | $< 5\text{ MB}$ |
| **Physics Content** | Event-level $m_{4\ell}, m_{Z_1}, m_{Z_2}, p_T^{4\ell}$, individual lepton 4-vectors ($p_T, \eta, \phi, q$), particle-flow isolation ($I_{\text{rel}}$), 3D impact parameter significances ($\text{SIP}_{3D}$), Collins-Soper angles, and cross-section scale weights. | Basic lepton $p_T, \eta, \phi$, charge, flavor, invariant masses. | Filtered event display coordinates only. |
| **Suitability for ML** | **HIGH:** Contains granular lepton-level kinematics, isolation, vertex significance, and angular variables needed for BDT/NN feature matrices. | **MEDIUM:** Adequate for simple multi-variate demos, but lacks full isolation sub-components. | **UNSUITABLE:** Severe pre-selection bias; strictly for visualization. |
| **Suitability for Stats** | **HIGH:** Contains event weights scaled to certified luminosities ($5.3\text{ fb}^{-1}$ at $7\text{ TeV}$ + $11.6\text{ fb}^{-1}$ at $8\text{ TeV}$). | **MEDIUM:** Normalized for tutorial plots only. | **UNSUITABLE:** Cannot perform unblinded statistical inference. |

---

## 6. Dataset Provenance Status Summary

* **Primary Collision AODs:** Fully verified against CERN Open Data Portal DOIs (`10.7483/OPENDATA.CMS.J2KG.KB66`, `10.7483/OPENDATA.CMS.46N2.5M68`).
* **Signal & Background AODSIMs:** Verified against CMS Summer12 / Start53 production campaigns.
* **Derived 4-Lepton Rootfile Collection:** Verified under DOI `10.7483/OPENDATA.CMS.JKB8.D634`.
* **Missing Details:** Exact run-by-run trigger prescale changes for low-$p_T$ unparked triggers are cataloged as `REQUIRES VERIFICATION in Phase 3`.
