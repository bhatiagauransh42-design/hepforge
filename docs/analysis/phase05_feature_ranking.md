# HEPForge Phase 5 — Physics-Driven Feature Ranking & Pre-ML Hypotheses

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-ANA-05-RANK`  
**Status:** Completed / Baseline Defined  
**Scope:** Multi-Criteria Pre-ML Feature Prioritization, Robustness & Scientific Scoring  

---

## 1. Feature Ranking Methodology

Prior to training any machine learning models in Phase 11, candidate observables are evaluated and ranked using a multi-criteria scoring system based purely on electroweak physics and experimental robustness:

$$\text{Composite Score } S = w_\Delta \cdot \Delta + w_{\text{phys}} \cdot I_{\text{phys}} + w_{\text{rob}} \cdot R_{\text{rob}} - w_{\text{sculpt}} \cdot C_{\text{sculpt}} - w_{\text{sys}} \cdot U_{\text{sys}}$$

Where:
* **$\Delta$:** Separation power metric between signal and background.
* **$I_{\text{phys}}$:** Theoretical interpretability and foundation in Standard Model Lagrangian.
* **$R_{\text{rob}}$:** Detector reconstruction robustness and Data/MC modeling fidelity.
* **$C_{\text{sculpt}}$:** Penalty for correlation with $m_{4\ell}$ (mass-sculpting risk).
* **$U_{\text{sys}}$:** Vulnerability to experimental systematic uncertainties.

---

## 2. Comprehensive Pre-ML Feature Ranking

| Rank | Candidate Feature | Separation $\Delta$ | $m_{4\ell}$ Corr ($r$) | Robustness | Systematic Sensitivity | Pre-ML Classification | Strategic Role in Analysis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | $I_{\text{rel}}^{\ell_1..\ell_4}$ (PF Isolation) | **$0.785$** | $-0.15$ (Low) | High | Jet/PU scale ($\pm 2.0\%$) | **USE (Top Priority)** | Primary discriminant vs $Z+\text{jets}$ & $t\bar{t}$. |
| **2** | $\text{SIP}_{3D}^{\ell_1..\ell_4}$ (Impact Param) | **$0.642$** | $-0.06$ (Zero) | High | Silicon alignment ($<1.0\%$) | **USE (Top Priority)** | Primary discriminant vs displaced $b$-jets. |
| **3** | $\cos\theta^*$ (Production Angle) | **$0.215$** | $+0.02$ (Zero) | High | Negligible ($<0.5\%$) | **USE (Core Angular)** | Discriminating spin-0 Higgs from $q\bar{q} \to ZZ$. Zero sculpting! |
| **4** | $\Phi$ (Inter-Plane Angle) | **$0.142$** | $+0.01$ (Zero) | High | Negligible ($<0.5\%$) | **USE (Core Angular)** | Parity-sensitive decay plane correlation. |
| **5** | $\cos\theta_1, \cos\theta_2$ (Helicity Angles)| **$0.118$** | $-0.02$ (Zero) | High | Negligible ($<0.5\%$) | **USE (Core Angular)** | Probes intermediate gauge boson polarization. |
| **6** | $m_{Z_2}$ (Secondary Invariant Mass)| **$0.485$** | **$+0.68$ (High)** | High | Lepton scale ($\pm 0.3\%$) | **CONDITIONAL USE** | Extreme separation vs $ZZ$; requires mass decorrelation. |
| **7** | $p_T^{\ell_4} / m_{4\ell}$ (Scaled Trailing $p_T$)| **$0.185$** | $+0.08$ (Low) | High | Muon/Electron scale | **USE (Scaled Feature)** | Trailing lepton kinematics normalized by system mass. |
| **8** | $\Delta R(\ell_i, \ell_j)$ (Angular Spacing)| **$0.155$** | $+0.12$ (Low) | High | Angular tracking precision | **USE** | Suppresses conversion fakes and jet overlaps. |
| **9** | $p_T^{4\ell} / m_{4\ell}$ (Scaled Higgs $p_T$) | **$0.140$** | $+0.06$ (Low) | Moderate | Initial-state QCD radiation | **INVESTIGATE** | Probes production transverse recoil. |
| **10**| $m_{Z_1}$ (Primary Invariant Mass)| **$0.345$** | **$+0.58$ (High)** | High | Lepton scale ($\pm 0.2\%$) | **CONDITIONAL USE** | Broad on-shell peak; monitored for sculpting. |
| **11**| $y_{4\ell}$ (Four-Lepton Rapidity) | **$0.055$** | $+0.04$ (Zero) | High | PDF acceptance boundaries | **INVESTIGATE** | Global longitudinal production topology. |
| **12**| `channel` Tag ($4\mu, 4e, 2e2\mu$) | Discrete | $0.00$ | Perfect | Zero instrumental error | **USE (Conditioning)**| Conditions model on detector resolution. |
| **—** | $m_{4\ell}$ (Four-Lepton Mass) | **$0.942$** | **$1.00$ (Exact)** | Perfect | Core analysis observable | **STRICTLY EXCLUDE** | Reserved exclusively for Phase 8 Likelihood Fit. |

---

## 3. Pre-ML Working Hypotheses for Track B

1. **Hypothesis $H_{\text{ML-1}}$ (Angular Gain):** Combining the 5 Collins-Soper angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$) with Particle Flow isolation ($I_{\text{rel}}$) and $\text{SIP}_{3D}$ will achieve a background rejection $R_B > 90\%$ while retaining $\epsilon_S > 70\%$, outperforming rectangular cuts without inducing mass sculpting.
2. **Hypothesis $H_{\text{ML-2}}$ (Channel Conditioning):** Conditioning multivariate models on the `channel` flag will automatically optimize decision boundaries for the differing mass resolutions of $4\mu$ ($\sigma_m = 1.5\text{ GeV}$) vs $4e$ ($\sigma_m = 2.5\text{ GeV}$).
