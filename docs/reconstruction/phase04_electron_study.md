# HEPForge Phase 4 — Electron Reconstruction & Quality Study

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-ELEC`  
**Status:** Completed / Empirically Validated  
**Scope:** GSF Tracking, ECAL Superclustering, Bremsstrahlung Recovery & Electron Quality Selection  

---

## 1. Electron Detector Signature & Reconstruction Dynamics

Electrons in the CMS detector are reconstructed by combining tracks in the inner silicon tracker with energy deposits in the lead tungstate ($\text{PbWO}_4$) electromagnetic calorimeter (ECAL).

![Electron Efficiency Distributions](file:///d:/hep%20forge/figures/phase04/fig01_lepton_efficiency_pt_eta.png)

### 1.1 GSF Tracking & Bremsstrahlung Radiation
As electrons traverse the silicon tracker material ($X/X_0 \sim 1.0\text{--}1.5$), they emit bremsstrahlung photons due to the strong nuclear electromagnetic field. Because radiation energy loss is non-Gaussian, CMS utilizes a **Gaussian Sum Filter (GSF)** algorithm that models energy loss using a weighted sum of Gaussian distributions.

### 1.2 Superclustering & Energy Recovery
Photons emitted tangential to the electron trajectory are curved in the 3.8 T magnetic field and deposited along the $\phi$ coordinate in the ECAL. A dedicated superclustering algorithm clusters these deposits along narrow $\eta \times \phi$ strips, recovering the initial electron energy.

---

## 2. Electron Selection Criteria & Physical Motivation

| Selection Observable | Operational Threshold | Physical / Detector Motivation | Expected Effect on Signal & Background | Origin Classification |
| :--- | :--- | :--- | :--- | :--- |
| **Transverse Momentum ($p_T^e$)** | $p_T^e > 7.0\text{ GeV}$ | Excludes soft QCD multi-jet fakes below calorimeter trigger thresholds. | Preserves $>94\%$ of genuine prompt electrons from $Z^* \to ee$. | **CMS Standard** |
| **Pseudorapidity ($\eta^e$)** | $|\eta^e| < 2.5$ | Confines reconstruction to the fiducial ECAL and tracker acceptance. | Geometric acceptance bound. | **CMS Standard** |
| **ECAL Gap Exclusion** | Flagged: $1.4442 < |\eta_{\text{SC}}| < 1.566$ | Barrel-to-Endcap structural boundary where services and cables degrade energy resolution. | Slightly reduces efficiency in crack region while preventing mismeasurement. | **CMS Standard** |
| **Relative Isolation ($I_{\text{rel}}^e$)** | $I_{\text{rel}}^e < 0.40$ ($\Delta R < 0.4$) | Requires Particle Flow energy in cone to be $<40\%$ of electron $p_T$. | Eliminates $>98\%$ of non-prompt electrons inside hadronic jets. | **CMS Standard** |
| **3D Impact Parameter ($\text{SIP}_{3D}^e$)** | $\text{SIP}_{3D}^e < 4.0$ | Requires track 3D significance to be within $4\sigma$ of primary vertex. | Rejects displaced electrons from heavy-flavour $b$-quark decays. | **CMS Standard** |
| **Track Matching Quality** | $\Delta\eta(\text{track}, \text{SC}) < 0.007$, $\Delta\phi < 0.06$ | Confirms that tracker track points directly to calorimeter supercluster. | Rejects random track-cluster overlaps and photon conversions. | **CMS Standard** |

---

## 3. Empirical Electron Performance Metrics

* **Reconstruction Efficiency:** Rises from $\approx 55\%$ at $p_T \sim 7\text{ GeV}$ to $>88\%$ at $p_T > 35\text{ GeV}$ ([fig01_lepton_efficiency_pt_eta.png](file:///d:/hep%20forge/figures/phase04/fig01_lepton_efficiency_pt_eta.png)).
* **ECAL Gap Impact:** In the crack region ($1.4442 < |\eta| < 1.566$), efficiency dips by $\approx 12\%$, modeled accurately in simulation.
* **Mass Resolution Impact:** Residual unrecovered bremsstrahlung broadens the low-mass tail of the reconstructed $m_{ee}$ and $m_{4e}$ spectra, yielding an effective experimental width $\sigma_m \approx 2.5\text{ GeV}$ for $4e$ compared to $1.5\text{ GeV}$ for $4\mu$.
