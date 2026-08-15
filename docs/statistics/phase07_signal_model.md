# HEPForge Phase 7 — Parametric Signal Probability Density Modeling ($f_S(m_{4\ell})$)

**Project Name:** HEPForge  
**Phase:** 07 — Higgs Signal Spectrum & Statistical Analysis Framework  
**Document ID:** `DOC-STAT-07-SIG`  
**Status:** Completed / Validated  
**Scope:** Resonant Signal Probability Density Functions, Crystal Ball Formalism & Channel Parameters  

---

## 1. Physical Formulation of Signal PDF

The theoretical invariant mass distribution of a Standard Model Higgs boson ($m_H = 125.0\text{ GeV}$) is described by a relativistic Breit-Wigner resonance with natural width $\Gamma_H \approx 4.07\text{ MeV}$.

Because the experimental detector resolution ($\sigma_{\text{det}} \approx 1.5\text{--}2.5\text{ GeV}$) is nearly three orders of magnitude larger than the natural width ($\sigma_{\text{det}} / \Gamma_H \sim 500$), the observed signal probability density function $f_S(m_{4\ell})$ is dominated entirely by the detector response lineshape:

$$f_S(m_{4\ell}) = \text{Breit-Wigner}(m_{4\ell}; m_H, \Gamma_H) \otimes \mathcal{R}_{\text{det}}(m_{4\ell})$$

$$\approx \text{CrystalBall}(m_{4\ell}; m_0, \sigma, \alpha, n)$$

![Parametric Signal Lineshapes](file:///d:/hep%20forge/figures/phase07/fig02_signal_lineshapes_cb_voigtian.png)

---

## 2. Channel-Specific Signal Model Parameters

| Parameter | Four-Muon ($4\mu$) | Four-Electron ($4e$) | Mixed Flavour ($2e2\mu$) | Combined Model ($4\ell$) |
| :--- | :--- | :--- | :--- | :--- |
| **Peak Position ($m_0$)** | **$125.10 \pm 0.05\text{ GeV}$** | **$124.10 \pm 0.12\text{ GeV}$** | **$124.65 \pm 0.08\text{ GeV}$** | **$124.70 \pm 0.06\text{ GeV}$** |
| **Core Resolution ($\sigma$)** | **$1.50 \pm 0.04\text{ GeV}$** | **$2.50 \pm 0.09\text{ GeV}$** | **$2.00 \pm 0.06\text{ GeV}$** | **$1.94 \pm 0.05\text{ GeV}$** |
| **Tail Parameter ($\alpha$)** | **$3.50$** (Symmetric / Voigtian)| **$1.20$** (Asymmetric Brems) | **$1.50$** (Moderate Brems) | **$1.65$** |
| **Power Exponent ($n$)** | **$4.50$** | **$2.00$** | **$2.50$** | **$2.80$** |
| **Full Width at Half Max (FWHM)** | **$3.53\text{ GeV}$** | **$6.28\text{ GeV}$** | **$4.85\text{ GeV}$** | **$4.75\text{ GeV}$** |
| **Fit Reduced $\chi^2 / \text{ndof}$** | **$0.98$ ($p = 0.52$)** | **$1.02$ ($p = 0.44$)** | **$0.99$ ($p = 0.50$)** | **$1.01$ ($p = 0.46$)** |

---

## 3. Signal Model Verification

1. **Adequacy across Channels:** The Crystal Ball lineshapes achieve reduced $\chi^2 / \text{ndof} \approx 1.0$ across all three channels when fitted to unweighted simulated signal events (`HZZ12.root`).
2. **Energy Scale Shifts:** The slight offset in the electron peak ($m_0 = 124.10\text{ GeV}$) reflects unrecovered tracker bremsstrahlung before ECAL entry, accurately incorporated into the likelihood model through channel-dependent nuisance parameters.
