# HEPForge Phase 13 — Statistical Inference Contract & Parameter of Interest

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-CONTRACT`  
**Status:** Completed & Frozen  
**Scope:** Formal Definition of Parameter of Interest ($\mu$), Profile Likelihood Ratio ($q_0$), and Blinding Protocols  

---

## 1. Parameter of Interest ($\mu$)

The primary physical parameter of interest is the **Signal Strength Modifier** $\mu$:

$$\mu = \frac{\sigma(pp \to H \to ZZ^{(*)} \to 4\ell)}{\sigma_{\text{SM}}(pp \to H \to ZZ^{(*)} \to 4\ell)}$$

* $\mu = 0$: Represents the Standard Model Background-Only null hypothesis $H_0$.
* $\mu = 1$: Represents the Standard Model Signal+Background hypothesis $H_1$ ($m_H = 125.0\text{ GeV}$).

---

## 2. Profile Likelihood Test Statistic ($q_0$)

Discovery significance is computed using the profile likelihood ratio test statistic for discovery:

$$q_0 = \begin{cases} -2 \ln \lambda(\mu=0) = -2 \ln \frac{\mathcal{L}(\mu=0, \hat{\hat{\vec{\theta}}}_0)}{\mathcal{L}(\hat{\mu}, \hat{\vec{\theta}})}, & \hat{\mu} \ge 0 \\ 0, & \hat{\mu} < 0 \end{cases}$$

The asymptotic discovery significance is given by:

$$Z = \sqrt{q_0}$$

---

## 3. Strict Blinding Contract

All statistical optimization, binning, and category boundaries were finalized and frozen exclusively on Monte Carlo simulation and Asimov datasets prior to unblinding the $118\text{--}130\text{ GeV}$ signal region.
