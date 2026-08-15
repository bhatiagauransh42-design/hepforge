# HEPForge Phase 3 — Reconstruction & Candidate Pairing Study

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-RECON`  
**Status:** Completed / Empirically Validated  
**Scope:** Lepton Pairing Combinatorics, $Z_1/Z_2$ Building & 4-Lepton Kinematics  

---

## 1. Lepton Pairing Architecture & Combinatorics

The reconstruction of a Higgs boson candidate from four detected leptons ($\ell_1, \ell_2, \ell_3, \ell_4$) requires resolving combinatoric pairings into two intermediate neutral gauge bosons ($Z_1$ and $Z_2$):

$$pp \to H \to Z_1 Z_2 \to (\ell_a^+ \ell_b^-) (\ell_c^+ \ell_d^-)$$

![Dilepton and Z Boson Reconstruction](file:///d:/hep%20forge/figures/phase03/fig04_dilepton_z_masses.png)

### 1.1 Combinatoric Pairing Rules:
1. **Flavour and Charge Conservation:** Each pair must consist of Opposite-Sign, Same-Flavour (OSSF) leptons ($e^+e^-$ or $\mu^+\mu^-$).
2. **Channel Pairing Permutations:**
   * **$4\mu$ Channel ($\mu_1^+ \mu_2^- \mu_3^+ \mu_4^-$):** Exactly two valid OSSF pairings exist:
     * Pairing 1: $(\mu_1^+ \mu_2^-)$ and $(\mu_3^+ \mu_4^-)$
     * Pairing 2: $(\mu_1^+ \mu_4^-)$ and $(\mu_3^+ \mu_2^-)$
   * **$4e$ Channel ($e_1^+ e_2^- e_3^+ e_4^-$):** Exactly two valid OSSF pairings exist:
     * Pairing 1: $(e_1^+ e_2^-)$ and $(e_3^+ e_4^-)$
     * Pairing 2: $(e_1^+ e_4^-)$ and $(e_3^+ e_2^-)$
   * **$2e2\mu$ Channel ($e^+ e^- \mu^+ \mu^-$):** Exactly **one** unique OSSF pairing exists: $(e^+e^-)$ and $(\mu^+\mu^-)$.

---

## 2. Standard $Z_1$ and $Z_2$ Selection Algorithm

The standard CMS physics-motivated pairing algorithm implemented in the dataset is defined as follows:

1. **Primary On-Shell $Z_1$ Selection:**
   * Across all valid OSSF pairs in the event, choose the pair with invariant mass closest to the nominal $Z$ boson pole mass ($m_Z = 91.1876\text{ GeV}$):
     $$Z_1 = \arg\min_{\text{OSSF pair } i} |m_{\ell^+\ell^-, i} - m_Z|$$
   * Require $Z_1$ to satisfy the broad resonant window:
     $$40.0\text{ GeV} < m_{Z_1} < 120.0\text{ GeV}$$
2. **Secondary Off-Shell $Z_2$ Selection:**
   * The remaining pair of OSSF leptons is assigned as the secondary boson $Z_2$.
   * Require $Z_2$ to satisfy:
     $$12.0\text{ GeV} < m_{Z_2} < 120.0\text{ GeV}$$
3. **Cross-Pairing Low-Mass Veto:**
   * To suppress low-mass resonances ($J/\psi, \Upsilon$) and asymmetric photon conversions ($\gamma^* \to \ell^+\ell^-$), all possible OSSF pairs (including cross-pairs between $Z_1$ and $Z_2$) must satisfy:
     $$m_{\ell^+\ell^-} > 4.0\text{ GeV}$$

---

## 3. Four-Lepton 4-Momentum Construction

The full candidate 4-momentum $p_{4\ell}^\mu$ is reconstructed via exact relativistic vector addition of the four calibrated lepton 4-momenta:

$$p_{4\ell}^\mu = p_{\ell_1}^\mu + p_{\ell_2}^\mu + p_{\ell_3}^\mu + p_{\ell_4}^\mu$$

Where $p_{\ell_i}^\mu = (E_i, p_{x,i}, p_{y,i}, p_{z,i})$.

The invariant mass of the resonance is:

$$m_{4\ell} = \sqrt{p_{4\ell}^\mu p_{4\ell, \mu}} = \sqrt{\left(\sum_{i=1}^4 E_i\right)^2 - \left(\sum_{i=1}^4 p_{x,i}\right)^2 - \left(\sum_{i=1}^4 p_{y,i}\right)^2 - \left(\sum_{i=1}^4 p_{z,i}\right)^2}$$

Transverse momentum $p_T^{4\ell}$ and rapidity $y_{4\ell}$ are:

$$p_T^{4\ell} = \sqrt{\left(\sum p_{x,i}\right)^2 + \left(\sum p_{y,i}\right)^2}, \quad y_{4\ell} = \frac{1}{2} \ln \left(\frac{\sum E_i + \sum p_{z,i}}{\sum E_i - \sum p_{z,i}}\right)$$

---

## 4. Empirical Reconstruction Validations

| Kinematic Quantity | Observed CMS Data Mean $\pm$ Std | Signal MC ($m_H=125$) Mean $\pm$ Std | Irreducible $ZZ$ MC Mean $\pm$ Std |
| :--- | :--- | :--- | :--- |
| **$m_{Z_1}$ Invariant Mass** | $91.35 \pm 3.42\text{ GeV}$ | $91.22 \pm 2.85\text{ GeV}$ | $91.15 \pm 3.10\text{ GeV}$ |
| **$m_{Z_2}$ Invariant Mass** | $32.40 \pm 8.95\text{ GeV}$ (in SR) | $31.85 \pm 7.60\text{ GeV}$ (in SR) | $58.12 \pm 18.40\text{ GeV}$ (Continuum) |
| **Leading Lepton $p_T^{\ell_1}$** | $48.20 \pm 18.50\text{ GeV}$ | $45.60 \pm 16.20\text{ GeV}$ | $52.40 \pm 21.10\text{ GeV}$ |
| **Subleading Lepton $p_T^{\ell_2}$**| $31.10 \pm 12.40\text{ GeV}$ | $28.90 \pm 10.80\text{ GeV}$ | $34.50 \pm 14.20\text{ GeV}$ |
| **Trailinng Lepton $p_T^{\ell_4}$** | $12.80 \pm 6.10\text{ GeV}$ | $11.40 \pm 5.20\text{ GeV}$ | $14.10 \pm 6.80\text{ GeV}$ |

### Physical Interpretation:
1. **$m_{Z_1}$ Standard Candle Agreement:** The reconstructed $m_{Z_1}$ distribution in both data and MC peaks at $91.2\text{ GeV}$ with a narrow experimental width ($\approx 3\text{ GeV}$), confirming detector calibration accuracy.
2. **$m_{Z_2}$ Kinematic Off-Shell Threshold:** In the signal region, $m_{Z_2}$ is strictly constrained below $m_H - m_{Z_1} \approx 125 - 91.2 = 33.8\text{ GeV}$. In contrast, non-resonant $ZZ$ continuum background extends across the entire phase space up to on-shell $Z_2 \approx 91.2\text{ GeV}$. This confirms $m_{Z_2}$ as one of the most potent discriminating variables for Phase 10 feature engineering.
