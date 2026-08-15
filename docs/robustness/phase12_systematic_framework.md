# HEPForge Phase 12 — Systematic Variation Framework & Mathematical Formalism

**Project Name:** HEPForge  
**Phase:** 12 — Robustness, Systematics, Adversarial Debiasing & Physics-Safe Machine Learning  
**Document ID:** `DOC-ROB-12-SYSFRAME`  
**Status:** Completed & Empirically Integrated  
**Scope:** Formal Mapping $X \to X(\theta)$, Nuisance Parameters $\theta \in \Theta$ & Sensitivity Derivatives  

---

## 1. Mathematical Framework for Experimental Systematics

Let $\vec{x} \in \mathbb{R}^D$ represent the nominal reconstructed feature vector of an event. Under an experimental nuisance parameter $\theta_k \in [-\sigma_k, +\sigma_k]$, the input undergoes a deterministic or stochastic transformation:

$$\vec{x} \longrightarrow \vec{x}(\vec{\theta}) = \mathcal{T}(\vec{x}; \vec{\theta})$$

The classifier output response is defined as:

$$\Delta f(\vec{x}; \vec{\theta}) = f(\vec{x}(\vec{\theta})) - f(\vec{x})$$

The total systematic variance of an operating point metric $M$ (e.g. Signal Efficiency $\epsilon_S$, Significance $Z$) is given by:

$$\sigma_{\text{sys}}^2(M) = \sum_{k=1}^K \left( \frac{\partial M}{\partial \theta_k} \sigma_{\theta_k} \right)^2 + \sum_{j \ne k} \rho_{jk} \left( \frac{\partial M}{\partial \theta_j} \sigma_{\theta_j} \right) \left( \frac{\partial M}{\partial \theta_k} \sigma_{\theta_k} \right)$$

---

## 2. Systematic Parameter Table for CMS 7+8 TeV Analysis

```
+---------------------------------------------------------------------------------------------------+
| CMS RUN 1 SYSTEMATIC PARAMETER UNCERTAINTIES                                                      |
+----+--------------------------------+-----------+-------------------------------------------------+
| #  | Systematic Source              | Symbol    | Magnitude (+- 1 sigma)                          |
+----+--------------------------------+-----------+-------------------------------------------------+
| 1  | Integrated Luminosity (7+8 TeV)| theta_lumi| +- 4.4% (Direct normalization)                  |
| 2  | Lepton Identification / Iso SF | theta_lep | +- 3.0% (Shape + Yield shift)                   |
| 3  | Lepton Energy Scale            | theta_les | +- 1.5% (Kinematic transformation)              |
| 4  | Lepton Energy Resolution       | theta_ler | + 20% Extra Gaussian smearing                   |
| 5  | Irreducible ZZ Theory Cross-Sec| theta_zz  | +- 10.0% (NNLO QCD/EW scale)                    |
| 6  | Reducible Z+jets / ttbar Norm  | theta_red | +- 30.0% (Data-driven fake rate)                |
+----+--------------------------------+-----------+-------------------------------------------------+
```
