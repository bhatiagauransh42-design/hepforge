# HEPForge Phase 5 — Background Modeling Limitations & Systematic Mitigations

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-BKG-05-LIMIT`  
**Status:** Completed / Documented  
**Scope:** Systematic Audit of Background Simulation Constraints, Gaps, and Mitigation Protocols  

---

## 1. Background Limitation Register

| Limitation ID | Background Affected | Issue & Physical Origin | Scientific Severity | Impact on Signal Region Analysis | Methodological Mitigation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `BKG-LIM-01` | Reducible $Z+\text{jets}$ (`DY50TuneZ12`) | High rejection factor ($>10^5$) leaves few raw MC events in the signal region ($118\text{--}130\text{ GeV}$), causing raw bin Poisson instability. | **MODERATE** | Direct raw bin counting would yield high statistical variance on background expectation. | **Parametric Sideband Smoothing:** In Phase 6/8, the $Z+\text{jets}$ shape will be modeled via smooth exponential/polynomial functions fitted in isolation sidebands, avoiding raw bin fluctuations. |
| `BKG-LIM-02` | Rare Multiboson Processes ($WZ, t\bar{t}Z$) | Dedicated Open Data ntuples for rare processes ($WZ \to 3\ell\nu, t\bar{t}Z, ZZZ$) are not pre-packaged in Record 5501. | **LOW** | Combined contribution is theoretically $<0.05\text{ events}$ in the signal window (negligible vs $ZZ = 5.67$). | Accounted for by assigning a conservative $+10\%$ systematic uncertainty band to the overall non-resonant background normalization. |
| `BKG-LIM-03` | NLO Diboson $k$-Factor Scaling | $gg \to ZZ$ loop-box contribution is modeled via global scale factor ($k = 1.386$) rather than full differential matrix elements. | **LOW** | Minor residual shape uncertainty at very high $m_{4\ell} > 300\text{ GeV}$; zero effect at $m_H = 125\text{ GeV}$. | Assign a $\pm 4.0\%$ theoretical cross-section uncertainty to $ZZ$ normalization in the likelihood fit. |
| `BKG-LIM-04` | Generator Tune & PDF Constraints | MC samples use `PYTHIA 6.426` with `TuneZ2*` and `CT10` parton distribution functions. | **VERY LOW** | Standard benchmark for LHC Run 1 analyses; validated by published CMS publications. | Evaluated within standard PDF acceptance uncertainties ($\pm 1.5\%$). |
| `BKG-LIM-05` | Pileup Reweighting Precision | In-time and out-of-time pileup in 2012 data ($\langle \mu \rangle \approx 21$) induces small isolation efficiency shifts. | **LOW** | Minor variation in Particle Flow isolation efficiency. | Validated in on-shell $Z \to \ell\ell$ control samples; incorporated as a $\pm 2.0\%$ isolation systematic. |

---

## 2. Conclusion on Modeling Adequacy

None of the documented limitations affect the core research question or threaten the validity of Phase 5 conclusions. The dominant background ($ZZ \to 4\ell$) is simulated with exceptional statistical power ($N > 4.4\text{M}$ generated events across channels, equivalent to $>14,000\text{ fb}^{-1}$), providing an ultra-precise background template for both Track A and Track B analyses.
