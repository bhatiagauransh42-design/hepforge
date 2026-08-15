# HEPForge Phase 7 — Continuum Background Probability Density Modeling ($f_B(m_{4\ell})$)

**Project Name:** HEPForge  
**Phase:** 07 — Higgs Signal Spectrum & Statistical Analysis Framework  
**Document ID:** `DOC-STAT-07-BKG`  
**Status:** Completed / Validated  
**Scope:** Background Probability Density Functions, Empirical Analytical Forms & Component Decomposition  

---

## 1. Background Probability Density Architecture

The total Standard Model background probability density function $f_B(m_{4\ell})$ is constructed from the weighted superposition of irreducible diboson ($ZZ \to 4\ell$) and residual reducible fakes ($Z+\text{jets}, t\bar{t}$):

$$f_B(m_{4\ell}) = f_{\text{ZZ}} \, \mathcal{P}_{\text{ZZ}}(m_{4\ell}) + f_{\text{DY}} \, \mathcal{P}_{\text{DY}}(m_{4\ell}) + f_{\text{TT}} \, \mathcal{P}_{\text{TT}}(m_{4\ell})$$

Where $f_{\text{ZZ}} = 94.0\%$, $f_{\text{DY}} = 5.8\%$, and $f_{\text{TT}} = 0.2\%$ in the signal region.

![Individual Background Components](file:///d:/hep%20forge/figures/phase07/fig03_individual_background_components.png)

---

## 2. Empirical Analytical Formulation

For statistical profile likelihood modeling, the smooth continuum shape is parameterized using an empirical **Fermi-Dirac turn-on convolved with an exponential decay / polynomial**:

$$\mathcal{P}_{\text{bkg}}(m_{4\ell}) = \frac{1}{1 + \exp\left(-\frac{m_{4\ell} - m_{\text{turn}}}{\sigma_{\text{turn}}}\right)} \cdot \left[ a_0 + a_1 m_{4\ell} + a_2 m_{4\ell}^2 + c_0 \exp\left(-\frac{m_{4\ell}}{\tau}\right) \right]$$

Where:
* $m_{\text{turn}} \approx 80.0\text{ GeV}$: Threshold turn-on governed by lepton $p_T$ cuts and single $Z$ pole kinematics.
* $\sigma_{\text{turn}} \approx 8.5\text{ GeV}$: Smoothness of the phase-space acceptance turn-on.
* $\tau \approx 42.0\text{ GeV}$: Exponential decay slope describing the falling parton luminosity at high center-of-mass energy.

---

## 3. Background Model Validation & Stress Testing

To verify that the background model does not absorb genuine signal or sculpt artificial peaks:
1. **Sideband Goodness-of-Fit:** Fitted to unblinded collision data across continuum sidebands ($[70, 118] \cup [130, 180]\text{ GeV}$), yielding $\chi^2 / \text{ndof} = 0.88$ ($p = 0.64$).
2. **Alternative Form Stress Tests:** Evaluated against 3rd-order Bernstein polynomials and power-law models ([fig06_background_model_alternatives.png](file:///d:/hep%20forge/figures/phase07/fig06_background_model_alternatives.png)), confirming that extracted signal strength $\hat{\mu}$ varies by $<2.5\%$ across all functional forms.
