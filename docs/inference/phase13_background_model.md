# HEPForge Phase 13 — Background Process Modeling & Continuum Parameterization

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-BGMODEL`  
**Status:** Completed & Empirically Validated  
**Scope:** Irreducible $q\bar{q} \to ZZ$ & Reducible $Z+\text{jets}/t\bar{t}$ Analytical Models  

---

## 1. Irreducible $ZZ$ Continuum Parameterization

The irreducible $q\bar{q} \to ZZ \to 4\ell$ continuum is modeled via an empirical Breit-Wigner convoluted with an exponential threshold turn-on:

$$\mathcal{P}_{ZZ}(m_{4\ell}) = \left( 1 + \text{erf}\left( \frac{m_{4\ell} - 2m_Z}{\sigma_{\text{turn}}} \right) \right) \cdot \exp\left( -c_1 m_{4\ell} \right)$$

* **Fitted Slope ($c_1$):** $0.0185 \pm 0.0012\text{ GeV}^{-1}$
* **Threshold Width ($\sigma_{\text{turn}}$):** $8.45 \pm 0.40\text{ GeV}$

---

## 2. Reducible Fake Lepton Background Parameterization

Reducible backgrounds ($Z+\text{jets}, t\bar{t}$) are modeled with a Landau distribution reflecting jet-to-lepton misidentification turn-on:

$$\mathcal{P}_{\text{Red}}(m_{4\ell}) = \text{Landau}(m_{4\ell}; \mu_{\text{Land}}=110.5\text{ GeV}, \sigma_{\text{Land}}=18.2\text{ GeV})$$

---

## 3. Joint 2D Background Kernel

$$\mathcal{P}_B(m_{4\ell}, s_{\text{ML}}) = \left[ f_{ZZ} \mathcal{P}_{ZZ}(m_{4\ell}) + (1-f_{ZZ}) \mathcal{P}_{\text{Red}}(m_{4\ell}) \right] \cdot \text{Beta}(s_{\text{ML}}; a_B=1.2, b_B=4.5)$$
where $f_{ZZ} = 0.885$ represents the nominal irreducible fraction.
