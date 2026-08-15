# HEPForge Phase 5 — Physics Feature Classification & Governance Catalogue

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-ANA-05-CAT`  
**Status:** Completed / Authoritative Reference  
**Scope:** Physics Observable Governance, Classification (`USE`, `CONDITIONAL USE`, `INVESTIGATE`, `EXCLUDE`) & Scientific Justifications  

---

## 1. Feature Classification Schema

Every candidate observable evaluated in Phase 5 is assigned to exactly one formal governance category based on its separation power, physical interpretability, mass correlation, and risk of inducing mass sculpting:

```
+---------------------------------------------------------------------------------------------------+
| 1. USE: Fully approved for classical selection (Track A) and ML feature matrices (Track B).       |
| 2. CONDITIONAL USE: High separation power, but requires mass-decorrelation or scaling.            |
| 3. INVESTIGATE: Promising physical variable requiring additional systematic evaluation in Phase 7.|
| 4. EXCLUDE: Strictly quarantined from ML feature spaces to prevent class leakage or mass sculpting|
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Comprehensive Physics Feature Catalogue

| Feature Name | Definition & Formula | Physical Signal vs Background Behavior | Separation $\Delta$ | $m_{4\ell}$ Corr ($r$) | Sculpting Risk | Final Classification | Scientific Justification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$I_{\text{rel}}^{\ell_1..\ell_4}$** | $I_{\text{rel}} = \frac{\sum p_T^{\text{cone}}}{p_T^{\ell}}$ | Signal leptons peak at $<0.08$; jet fakes in $Z+\text{jets}$ have broad tails $>0.40$. | **$0.785$** | $-0.15$ | **Zero** | **USE** | Supreme discriminant vs reducible backgrounds. Uncorrelated with resonance mass. |
| **$\text{SIP}_{3D}^{\ell_1..\ell_4}$**| $\text{SIP}_{3D} = \frac{|d_{3D}|}{\sigma_{3D}}$ | Signal prompt tracks $<2.0$; $b$-hadron decays in $t\bar{t}$ exceed $>4.0$. | **$0.642$** | $-0.06$ | **Zero** | **USE** | Supreme discriminant vs displaced heavy flavour. Lifetime physics is mass-independent. |
| **$\cos\theta^*$** | Polar angle of $Z_1$ in $4\ell$ CS frame | Signal is spin-0 isotropic (flat); $q\bar{q} \to ZZ$ is forward-peaked ($1+\cos^2\theta^*$). | **$0.215$** | $+0.02$ | **Zero** | **USE** | Core angular observable for separating Higgs from diboson continuum. Zero mass sculpting. |
| **$\Phi$** | Angle between $Z_1$ & $Z_2$ decay planes | Signal shows scalar $CP$-even modulation $1 + 0.3\cos(2\Phi)$; $ZZ$ is flat. | **$0.142$** | $+0.01$ | **Zero** | **USE** | Essential angular parity observable. Pure geometric angle. |
| **$\cos\theta_1, \cos\theta_2$**| Helicity polar angles in $Z$ rest frames | Probes transverse vs longitudinal gauge boson polarization. | **$0.118$** | $-0.02$ | **Zero** | **USE** | Mass-independent helicity observable. |
| **$\Phi_1$** | Azimuthal angle between $Z_1$ plane & beam | Modulated by initial-state tensor structures. | **$0.095$** | $0.00$ | **Zero** | **USE** | Complementary angular observable. |
| **$p_T^{\ell_4} / m_{4\ell}$** | Scaled trailing lepton momentum | Normalized trailing lepton $p_T$ suppresses soft hadron fakes. | **$0.185$** | $+0.08$ | **Low** | **USE** | Scaling by $m_{4\ell}$ removes mass dependence while preserving soft lepton separation. |
| **$\Delta R(\ell_i, \ell_j)$**| Spatial separation $\sqrt{(\Delta\eta)^2 + (\Delta\phi)^2}$ | Rejects collinear conversion fakes and overlapping hadronic showers. | **$0.155$** | $+0.12$ | **Low** | **USE** | Geometric separation metric. |
| **`channel`** | Category tag ($1: 4\mu, 2: 4e, 3: 2e2\mu$) | Discrete state conditioning on detector resolution. | Discrete | $0.00$ | **Zero** | **USE** | Symmetrically present in Data and MC. |
| **$m_{Z_2}$** | Off-shell pair mass $\sqrt{(p_3+p_4)^2}$ | Signal bounded below $33.8\text{ GeV}$; $ZZ$ continuum spans to $91.2\text{ GeV}$. | **$0.485$** | **$+0.68$** | **High** | **CONDITIONAL USE** | Immense separation power vs $ZZ$, but high correlation with $m_{4\ell}$. Must apply mass decorrelation! |
| **$m_{Z_1}$** | On-shell pair mass $\sqrt{(p_1+p_2)^2}$ | Narrow peak around $91.2\text{ GeV}$ for both signal and $ZZ$; non-resonant for $t\bar{t}$. | **$0.345$** | **$+0.58$** | **Moderate**| **CONDITIONAL USE** | Broad on-shell window $[40, 120]\text{ GeV}$ prevents mass sculpting in classical baseline. |
| **$p_T^{4\ell} / m_{4\ell}$** | Scaled four-lepton transverse boost | Probes initial-state gluon radiation recoil kinematics. | **$0.140$** | $+0.06$ | **Low** | **INVESTIGATE** | Evaluated in Phase 7 for theoretical QCD ISR systematic sensitivity. |
| **$y_{4\ell}$** | Four-lepton longitudinal rapidity | Longitudinal production phase space. | **$0.055$** | $+0.04$ | **Zero** | **INVESTIGATE** | Evaluated for PDF acceptance systematics. |
| **$m_{4\ell}$** | Resonant four-lepton mass $\sqrt{(\sum p_i)^2}$ | Direct Breit-Wigner resonance peak at $125\text{ GeV}$. | **$0.942$** | **$1.00$** | **Maximal** | **STRICTLY EXCLUDE** | **Prohibited from ML.** Reserved exclusively as continuous test statistic in Likelihood Fit. |
| **`GenParticles`** | Generator truth IDs and decay vertices | Direct Monte Carlo ground truth. | Truth | — | **Leakage** | **STRICTLY EXCLUDE** | Complete class label cheating. Quarantined for offline validation. |
| **`mc_weight`** | Normalization scale factors | Sample cross section scale factors. | Metadata | — | **Leakage** | **STRICTLY EXCLUDE** | Encodes sample identity. Quarantined from feature arrays. |
