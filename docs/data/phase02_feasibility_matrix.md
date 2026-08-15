# HEPForge Phase 2 — Experimental Dataset Feasibility Matrix

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-FEAS`  
**Status:** Completed / Authoritative Baseline  
**Scope:** Evaluation of CMS Open Data capabilities against HEPForge scientific requirements  

---

## 1. Feasibility Evaluation Matrix

This matrix provides a rigorous, evidence-based assessment of whether the publicly available CMS Open Data samples (specifically the standardized 2011–2012 4-Lepton release under DOI `10.7483/OPENDATA.CMS.JKB8.D634` and underlying AOD collections) support the physical, algorithmic, and statistical requirements of HEPForge.

| Experimental Requirement | Target Dataset / Collection | Supported? | Direct Authoritative Evidence | Confidence Level | Scientific Consequence & Implementation Path |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Real Collision Data** | `DoubleMu11.root`, `DoubleMu12.root`, `DoubleE11.root`, `DoubleE12.root` | **YES** | CERN Open Data DOI `10.7483/OPENDATA.CMS.JKB8.D634`; records 6004, 6005, 6006, 6007. Verified luminosity $\int \mathcal{L} dt = 5.3\text{ fb}^{-1}$ (7 TeV) + $11.6\text{ fb}^{-1}$ (8 TeV Run B+C). | **VERY HIGH** | Allows realistic unblinded evaluation of candidate events and direct comparison against Monte Carlo expectations. |
| **2. $H \to ZZ \to 4\ell$ Signal ($m_H=125\text{ GeV}$)** | `Higgs4L11.root`, `Higgs4L12.root` (`SMHiggsToZZTo4L_M-125_8TeV`) | **YES** | Generated with `POWHEG-BOX` + `PYTHIA 6` with full `Geant4` detector simulation. $N_{\text{events}} = 299,973$ in AODSIM; pre-skimmed in rootfiles collection. | **VERY HIGH** | Ample statistics to train ML classifiers without overtraining on signal MC fluctuations. |
| **3. $4\mu$ Channel Decomposition** | `channel == 1` in all Data and MC collections | **YES** | Verified branch `channel` / `id` flags in CMSSW analyzer outputs. High resolution ($\sigma_m \approx 1.5\text{ GeV}$). | **VERY HIGH** | Independent channel-by-channel baseline and ML training supported. |
| **4. $4e$ Channel Decomposition** | `channel == 2` in all Data and MC collections | **YES** | Verified electron collections with bremsstrahlung energy corrections applied during CMSSW reconstruction. | **VERY HIGH** | Full 4e analysis enabled; accounts for wider mass resolution ($\sigma_m \approx 2.5\text{ GeV}$). |
| **5. $2e2\mu$ Channel Decomposition** | `channel == 3` in all Data and MC collections | **YES** | Combinatoric pairing ($2e2\mu$ and $2\mu2e$) explicitly preserved in data ntuples. | **VERY HIGH** | Doubles the statistical sample size of individual same-flavour channels. |
| **6. Irreducible $ZZ \to 4\ell$ Background** | `ZZTo4mu.root`, `ZZTo4e.root`, `ZZTo2e2mu.root` | **YES** | `POWHEG-BOX` simulation with full SM matrix elements across $m_{4\ell} \in [70, 800]\text{ GeV}$. High statistics ($>1.5\text{M}$ events). | **VERY HIGH** | Accurate modeling of non-resonant electroweak diboson continuum. |
| **7. Reducible Backgrounds ($Z+\text{jets}, t\bar{t}, WZ$)** | `DYJetsToLL.root`, `TTJets.root`, `WZJets.root` | **YES** | `MadGraph` + `PYTHIA 6` samples containing heavy-flavour semi-leptonic decays and fake-lepton candidates. | **HIGH** | Enables training of isolation and impact parameter discriminants against reducible backgrounds. |
| **8. Four-Lepton Invariant Mass & Kinematics** | Branches `mass4l`, `massZ1`, `massZ2`, `pt4l`, `eta4l`, `phi4l` | **YES** | Pre-computed from calibrated lepton 4-momenta; verified in CMSSW analyzer `demoanalyzer_cfg_level3data.py`. | **VERY HIGH** | Supports exact reproduction of published CMS mass spectra and sideband definitions. |
| **9. Granular ML Features (Isolation, SIP, Angles)** | Branches `iso1..4`, `sip1..4`, `costhetastar`, `costheta1`, `costheta2`, `phi`, `phi1` | **YES** | Full Particle Flow relative isolation ($I_{\text{rel}}$), 3D impact parameter significance ($\text{SIP}_{3D}$), and 5 Collins-Soper angles present. | **VERY HIGH** | **Crucial for HEPForge:** Provides the complete multidimensional feature space necessary to train advanced BDTs and Neural Networks. |
| **10. Statistical Inference & Profile Likelihood** | Event branch `weight` / `ScaleFactor` | **YES** | Cross sections and luminosity scaling factors are embedded in event trees. | **VERY HIGH** | Enables unbinned/binned profile likelihood fits and extraction of expected discovery significance ($Z_\sigma$). |
| **11. Systematic Uncertainty Variations** | Luminosity ($2.5\%$), Lepton ID/ISO ($1\text{--}3\%$), Theory cross sections ($5\text{--}15\%$) | **YES** | Scale factor variations can be applied as nuisance parameters in the likelihood fit. | **HIGH** | Enables testing whether ML improvements survive systematic variations (Hypothesis $H_4$ and $H_5$). |

---

## 2. Feasibility Synthesis & Conclusion

* **Core Research Feasibility:** **CONFIRMED.** All physical processes, decay channels ($4\mu, 4e, 2e2\mu$), observables (kinematics, isolation, decay angles), and statistical weights required to answer the primary research question are fully present and verified in the public CMS Open Data collections.
* **Feature Completeness:** The dataset collection DOI `10.7483/OPENDATA.CMS.JKB8.D634` provides an optimal feature matrix that preserves full candidate-level granularity while avoiding the computational overhead of unprocessed terabyte-scale AODs.
* **Risk Assessment:** No critical data-availability blockers remain.
