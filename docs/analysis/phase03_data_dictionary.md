# HEPForge Phase 3 — Comprehensive Data Dictionary

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-DICT`  
**Status:** Completed / Authoritative Reference  
**Scope:** Observable Definitions, Types, Units, Reconstruction Levels & Leakage Risks  

---

## 1. Structure of the Data Dictionary

This dictionary catalogs all physical observables and reconstructed candidate variables extracted from the CMS Open Data 4-lepton collections. Each variable is annotated with its operational definition, unit, source reconstruction level, potential analysis bias, and machine learning leakage risk.

---

## 2. Lepton Kinematic & Identification Variables

| Variable Name | Type | Units | Physical Meaning | Reconstruction Level | Missingness | Potential Bias | ML Leakage Risk |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `b4_GM_pT` / `after_GM_pT` | `Double_t` | $\text{GeV}$ | Transverse momentum of Global Muons ($p_T = \sqrt{p_x^2 + p_y^2}$). | Track-fit + Muon Chamber hit matching | $0.0\%$ | Low-$p_T$ threshold cutoff at $5\text{ GeV}$. | **LOW:** Genuine physical kinematic observable. |
| `b4_GM_eta` / `after_GM_eta` | `Double_t` | Dimensionless | Pseudorapidity ($\eta = -\ln\tan(\theta/2)$) of muons. | Tracker + Muon spectrometer geometry | $0.0\%$ | Detector acceptance boundary at $|\eta| = 2.4$. | **LOW:** Symmetrical detector coordinate. |
| `GM_phi` | `Double_t` | Radians | Azimuthal angle $\phi$ of muons. | Reconstructed track vector | $0.0\%$ | Uniform $[-\pi, \pi]$ (modulo detector cracks). | **SAFE:** Unbiased geometric angle. |
| `GM_normchi2` | `Double_t` | Dimensionless | Normalized $\chi^2$ of global muon track fit ($\chi^2/\text{ndof}$). | Track reconstruction fit quality | $0.0\%$ | Non-prompt/fake muons exhibit higher $\chi^2$. | **LOW:** Powerful track quality discriminant. |
| `RM_RelPFIso` / `after_RM_RelPFIso` | `Double_t` | Dimensionless | Relative Particle Flow Isolation: $I_{\text{rel}} = \frac{\sum p_T^{\text{charged}} + \max(0, \sum E_T^{\text{neutral}} + \sum E_T^{\gamma} - 0.5 p_T^{\text{PU}})}{p_T^{\ell}}$ | Particle-flow candidate energy sum in $\Delta R < 0.4$ | $0.0\%$ | Higher in dense jets; pileup sensitive. | **VERY LOW / KEY ML FEATURE:** Essential discriminant against $Z+\text{jets}$ and $t\bar{t}$. |
| `b4_e_pT` / `after_e_pT` | `Double_t` | $\text{GeV}$ | Electron transverse momentum ($p_T = E_T$). | GSF track + ECAL supercluster matching | $0.0\%$ | Threshold cutoff at $7\text{ GeV}$. | **LOW:** Physical observable. |
| `b4_e_eta` / `after_e_eta` | `Double_t` | Dimensionless | Electron pseudorapidity $\eta$. | ECAL supercluster position | $0.0\%$ | ECAL barrel-endcap transition gap ($1.4442 < |\eta| < 1.566$). | **LOW:** Geometric fiducial bound. |
| `e_RelPFIso` / `after_e_RelPFIso` | `Double_t` | Dimensionless | Electron Particle Flow relative isolation ($I_{\text{rel}}$ in $\Delta R < 0.4$). | Particle-flow energy clustering | $0.0\%$ | Sensitive to bremsstrahlung and nearby activity. | **VERY LOW / KEY ML FEATURE:** Primary discriminant against non-prompt electrons. |
| `SIP3d_mu` / `SIP3d_e` | `Double_t` | Dimensionless | 3D Impact Parameter Significance: $\text{SIP}_{3D} = \frac{|d_{3D}|}{\sigma_{3D}}$ relative to primary vertex. | 3D track vertex impact parameter fit | $0.0\%$ | Heavy-flavour $b$-quark decays have large $\text{SIP}_{3D} > 4$. | **VERY LOW / KEY ML FEATURE:** Distinguishes prompt prompt leptons ($\text{SIP} < 4$) from displaced decays. |

---

## 3. Dilepton & Intermediate $Z$ Candidate Variables

| Variable Name | Type | Units | Physical Meaning | Reconstruction Level | Missingness | Potential Bias | ML Leakage Risk |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `massZto2muon` | `Double_t` | $\text{GeV}$ | Invariant mass of inclusive opposite-sign dimuons ($Z \to \mu^+\mu^-$). | 2-body invariant mass $m_{\mu\mu} = \sqrt{(p_1+p_2)^2}$ | $0.0\%$ | Breit-Wigner peak at $91.2\text{ GeV}$. | **SAFE:** Standard candle benchmark. |
| `massZto2e` | `Double_t` | $\text{GeV}$ | Invariant mass of inclusive opposite-sign dielectrons ($Z \to e^+e^-$). | 2-body invariant mass $m_{ee} = \sqrt{(p_1+p_2)^2}$ | $0.0\%$ | Breit-Wigner with radiative tail. | **SAFE:** Standard candle benchmark. |
| `mZa_4mu` / `mZa_4e` / `mZa_2mu2e` | `Double_t` | $\text{GeV}$ | Invariant mass of primary on-shell $Z_1$ candidate ($|m_{\ell^+\ell^-} - m_Z| = \min$). | 4-lepton pairing algorithm | $0.0\%$ | Peaked around $91.2\text{ GeV}$ for both signal and $ZZ$. | **LOW:** High physical salience. |
| `mZb_4mu` / `mZb_4e` / `mZb_2mu2e` | `Double_t` | $\text{GeV}$ | Invariant mass of secondary off-shell $Z_2$ candidate ($m_{Z_2} < m_Z - m_{Z_1}$). | 4-lepton pairing algorithm | $0.0\%$ | Signal has kinematic upper bound ($m_{Z_2} \lesssim 35\text{ GeV}$ for $m_H=125$); $ZZ$ continuum is flat. | **VERY LOW / HIGH SALIENCE:** Key feature for separating $H \to ZZ^*$ from continuum $ZZ$. |

---

## 4. Four-Lepton & Event-Level Resonance Variables

| Variable Name | Type | Units | Physical Meaning | Reconstruction Level | Missingness | Potential Bias | ML Leakage Risk |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `mass4mu_8TeV_low` | `Double_t` | $\text{GeV}$ | Four-muon invariant mass $m_{4\mu}$ in low-mass range ($70\text{--}180\text{ GeV}$). | 4-body invariant mass $m_{4\ell} = \sqrt{(\sum p_i)^2}$ | $0.0\%$ | Signal peaks at $125\text{ GeV}$; $ZZ$ threshold at $182\text{ GeV}$. | **HIGH RISK (MASS SCULPTING):** If used directly in ML training, model will sculpt an artificial peak in background. Must be excluded from Track B training! |
| `mass4e_8TeV_low` | `Double_t` | $\text{GeV}$ | Four-electron invariant mass $m_{4e}$ in low-mass range. | 4-body invariant mass $m_{4\ell}$ | $0.0\%$ | Signal peaks at $125\text{ GeV}$. | **HIGH RISK (MASS SCULPTING):** Excluded from training features. |
| `mass2mu2e_8TeV_low` | `Double_t` | $\text{GeV}$ | Two-muon-two-electron invariant mass $m_{2e2\mu}$. | 4-body invariant mass $m_{4\ell}$ | $0.0\%$ | Signal peaks at $125\text{ GeV}$. | **HIGH RISK (MASS SCULPTING):** Excluded from training features. |
| `mass4mu_full` | `Double_t` | $\text{GeV}$ | Four-muon mass in extended range ($70\text{--}600\text{ GeV}$). | 4-body invariant mass | $0.0\%$ | Captures high-mass on-shell $ZZ$ continuum. | **HIGH RISK:** Excluded from training. |
| `channel` | `Int_t` | Category | Decay channel identifier ($1: 4\mu, 2: 4e, 3: 2e2\mu$). | Final state lepton flavors | $0.0\%$ | Discrete event tag. | **SAFE:** Category conditioning variable. |
| `NGMuons` / `NGoodGMuons` | `Int_t` | Count | Multiplicity of total / quality-passing muons in the event. | Event object count | $0.0\%$ | Discrete count $\ge 2$ or $\ge 4$. | **SAFE:** Event topology descriptor. |
| `Nelectrons` / `NGoodElectron` | `Int_t` | Count | Multiplicity of total / quality-passing electrons in the event. | Event object count | $0.0\%$ | Discrete count $\ge 2$ or $\ge 4$. | **SAFE:** Event topology descriptor. |
