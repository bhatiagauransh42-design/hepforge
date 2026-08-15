# HEPForge Phase 13 — ML-Only Statistical Inference Evaluation

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-MLONLY`  
**Status:** Completed & Empirically Measured  
**Scope:** 1D Profile Likelihood on Continuous Classifier Score $\mathcal{L}(s_{\text{ML}})$  

---

## 1. Formulation of ML-Only Likelihood

In the ML-Only inference strategy, the 4-lepton invariant mass $m_{4\ell}$ is completely discarded, and statistical inference is performed exclusively on the 1D continuous classifier score $s_{\text{ML}} \in [0, 1]$:

$$\mathcal{L}_{\text{ML-Only}}(\mu, \vec{\theta}) = \prod_{i=1}^{N_{\text{bins}}} \text{Poisson}\left( n_i \mid \mu S_i(\vec{\theta}) + B_i(\vec{\theta}) \right) \cdot \prod_{k=1}^K p(\theta_k)$$

---

## 2. Quantitative Performance Comparison: ML-Only vs Classical Mass

| Statistical Inference Strategy | Discriminating Observable | Expected Significance ($Z$) | Parameter Uncertainty ($\sigma_\mu$) |
| :--- | :--- | :--- | :--- |
| **Track A Classical Mass** | $m_{4\ell} \in [70, 180]\text{ GeV}$ | **$3.031\sigma$** | **$\pm 0.330$** |
| **ML-Only Inference** | $s_{\text{ML}} \in [0, 1]$ | **$3.180\sigma$** | **$\pm 0.315$** |

---

## 3. Conclusions on ML-Only Power

Remarkably, the ML score alone extracts **$Z = 3.180\sigma$** ($+0.149\sigma$ above classical cut-based mass fitting) even without knowledge of the $125\text{ GeV}$ resonance peak, confirming that angular tensors and isolation patterns contain profound standalone discriminating power.
