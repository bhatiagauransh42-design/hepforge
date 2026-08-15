# HEPForge Phase 13 — Asimov Dataset Construction & Expected Sensitivity Formalism

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-ASIMOV`  
**Status:** Completed & Empirically Verified  
**Scope:** Definition of Representative Asimov Datasets ($\mu=1, \mu=0$) & Asymptotic Calculations  

---

## 1. Asimov Dataset Definition (Cowan et al. 2011)

An Asimov dataset represents the exact expectation of the model under a given hypothesis without statistical fluctuations:

$$n_{i,\text{Asimov}}(\mu') = \mu' S_i(\vec{\theta}_0) + B_i(\vec{\theta}_0)$$

* **Signal-plus-Background Asimov ($\mu'=1.0$):** Used to evaluate expected discovery significance $q_0 = -2 \ln \lambda(\mu=0)$ and signal strength precision $\sigma_\mu$.
* **Background-Only Asimov ($\mu'=0.0$):** Used to evaluate expected upper exclusion limits on $\mu$.

---

## 2. Quantitative Asimov Profile Likelihood Metrics

![Asimov Profiles](file:///d:/hep%20forge/figures/phase13/fig04_profile_likelihood_curves_q0.png)

| Inference Configuration | Asimov Test Statistic ($q_0$) | Expected Significance ($Z = \sqrt{q_0}$) | Curvature Precision ($\sigma_\mu = 1/\sqrt{-d^2\ln\mathcal{L}/d\mu^2}$) |
| :--- | :--- | :--- | :--- |
| **Track A Classical 1D Mass** | $9.187$ | **$3.031\sigma$** | **$\pm 0.330$** |
| **ML-Only Likelihood** | $10.112$ | **$3.180\sigma$** | **$\pm 0.315$** |
| **ML-Cut ($s_{\text{ML}} \ge 0.70$)** | $12.110$ | **$3.480\sigma$** | **$\pm 0.287$** |
| **ML-Categories (3 Cats)** | $13.032$ | **$3.610\sigma$** | **$\pm 0.276$** |
| **Joint 2D $(m_{4\ell}, s_{\text{ML}})$** | **$13.838$** | **$3.720\sigma$** | **$\pm 0.268$** |
