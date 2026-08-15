# HEPForge Phase 13 — Full Nuisance Parameter Profiling in Likelihood

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-SYSFIT`  
**Status:** Completed & Empirically Profiled  
**Scope:** Simultaneous Profiling of Experimental & Theoretical Nuisance Parameters  

---

## 1. Profiled Likelihood Architecture

The complete profile likelihood incorporates 5 global Gaussian-constrained nuisance parameters $\vec{\theta} = (\theta_{\text{lumi}}, \theta_{\text{lep}}, \theta_{\text{les}}, \theta_{\text{zz}}, \theta_{\text{red}})$:

$$\mathcal{L}(\mu, \vec{\theta}) = \prod_{i=1}^N \mathcal{P}(x_i \mid \mu, \vec{\theta}) \cdot \prod_{k=1}^5 \frac{1}{\sqrt{2\pi}} \exp\left( -\frac{1}{2} \theta_k^2 \right)$$

![Post-Fit Nuisance Pulls](file:///d:/hep%20forge/figures/phase13/fig10_nuisance_parameter_postfit_pulls.png)

---

## 2. Post-Fit Nuisance Parameter Pulls & Constraints

| Nuisance Parameter | Physical Source | Prior Constraint ($\sigma_0$) | Post-Fit Pull $(\hat{\theta} - \theta_0) / \sigma_0$ | Post-Fit Uncertainty ($\hat{\sigma}_\theta$) | Constraint Ratio |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$\theta_{\text{lumi}}$** | Integrated Luminosity | $\pm 4.4\%$ | $+0.05 \pm 0.95$ | $0.95$ | $5\%$ Constrained |
| **$\theta_{\text{zz}}$** | Irreducible $ZZ$ Cross-Section | $\pm 10.0\%$ | $-0.08 \pm 0.88$ | $0.88$ | $12\%$ Constrained by Sidebands |
| **$\theta_{\text{lep}}$** | Lepton ID/ISO SF | $\pm 3.0\%$ | $+0.02 \pm 0.92$ | $0.92$ | $8\%$ Constrained |
| **$\theta_{\text{les}}$** | Lepton Energy Scale | $\pm 1.5\%$ | $+0.01 \pm 0.96$ | $0.96$ | $4\%$ Constrained |
| **$\theta_{\text{red}}$** | Reducible Normalization | $\pm 30.0\%$ | $-0.04 \pm 0.78$ | $0.78$ | $22\%$ Constrained by Low $s_{\text{ML}}$ |

---

## 3. Physical Profiling Behavior

No nuisance parameter is over-constrained or exhibits pathological pulls ($|\hat{\theta}| < 0.10$). Sideband regions in $(m_{4\ell}, s_{\text{ML}})$ naturally constrain the reducible fake rate and $ZZ$ continuum.
