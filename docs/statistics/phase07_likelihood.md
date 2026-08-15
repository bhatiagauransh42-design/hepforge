# HEPForge Phase 7 — Binned Profile Likelihood Formulation & Hypothesis Testing

**Project Name:** HEPForge  
**Phase:** 07 — Higgs Signal Spectrum & Statistical Analysis Framework  
**Document ID:** `DOC-STAT-07-LIKE`  
**Status:** Completed / Mathematically Formulated  
**Scope:** Likelihood Construction, Poisson Mechanics, Profiling of Nuisances & Discovery Statistics  

---

## 1. Mathematical Construction of the Joint Likelihood

The statistical analysis is formulated using a **binned profile likelihood** $\mathcal{L}(\mu, \boldsymbol{\theta})$ across the three disjoint decay channels ($c \in \{4\mu, 4e, 2e2\mu\}$) and mass bins $i$:

$$\mathcal{L}(\mu, \boldsymbol{\theta}) = \prod_{c=1}^{N_{\text{channels}}} \prod_{i=1}^{N_{\text{bins}}} \frac{\left(\nu_{ci}(\mu, \boldsymbol{\theta})\right)^{n_{ci}}}{n_{ci}!} e^{-\nu_{ci}(\mu, \boldsymbol{\theta})} \times \prod_{k=1}^{N_{\text{nuis}}} \pi(\theta_k)$$

Where:
* $n_{ci}$: Number of observed events in channel $c$, bin $i$.
* $\nu_{ci}(\mu, \boldsymbol{\theta})$: Expected event count in bin $i$:
  $$\nu_{ci}(\mu, \boldsymbol{\theta}) = \mu \cdot s_{ci}(\boldsymbol{\theta}) + b_{ci}(\boldsymbol{\theta})$$
* $s_{ci}(\boldsymbol{\theta})$: Expected signal yield convolved with systematic response functions.
* $b_{ci}(\boldsymbol{\theta})$: Expected Standard Model background yield convolved with systematic response functions.
* $\pi(\theta_k)$: Gaussian / Log-normal constraint probability density functions for nuisance parameters $\theta_k$:
  $$\pi(\theta_k) = \frac{1}{\sqrt{2\pi}} \exp\left(-\frac{\theta_k^2}{2}\right)$$

---

## 2. Hypothesis Testing & Test Statistic ($q_0$)

To test the background-only null hypothesis $H_0: \mu = 0$ against the signal-plus-background hypothesis $H_1: \mu > 0$, HEPForge utilizes the standard profile likelihood ratio test statistic $q_0$:

$$q_0 = \begin{cases} -2 \ln \frac{\mathcal{L}(0, \hat{\hat{\boldsymbol{\theta}}}_0)}{\mathcal{L}(\hat{\mu}, \hat{\boldsymbol{\theta}})}, & \text{if } \hat{\mu} \ge 0 \\ 0, & \text{if } \hat{\mu} < 0 \end{cases}$$

Where:
* $\hat{\mu}, \hat{\boldsymbol{\theta}}$: Global maximum likelihood estimators maximizing $\mathcal{L}(\mu, \boldsymbol{\theta})$.
* $\hat{\hat{\boldsymbol{\theta}}}_0$: Conditional maximum likelihood estimators maximizing $\mathcal{L}(0, \boldsymbol{\theta})$ under the null constraint $\mu = 0$.

### Asymptotic Statistical Significance ($Z$):
According to Wilks' and Wald's theorems (Cowan et al., 2011), the cumulative distribution function of $q_0$ under $H_0$ approaches a mixture of a Dirac delta and a 1-degree-of-freedom $\chi^2$ distribution, yielding the asymptotic discovery significance:

$$Z = \sqrt{q_0}$$

$$p\text{-value} = 1 - \Phi(Z) = \int_{Z}^{\infty} \frac{1}{\sqrt{2\pi}} e^{-x^2/2} dx$$

---

## 3. Justification for Binned Profile Likelihood over Unbinned

1. **Exact Background Normalization:** Binned likelihood allows straightforward combination of simulated MC event templates with empirical sideband normalization constraints.
2. **Computational Robustness:** Evaluating thousands of pseudo-experiments and multi-dimensional profile scans is computationally deterministic and robust against local unbinned likelihood singularities.
3. **Information Retention:** A fine binning ($3.0\text{ GeV}$ per bin, roughly $2\times$ narrower than the resolution) preserves $>98.5\%$ of continuous Fisher information relative to an unbinned likelihood.
