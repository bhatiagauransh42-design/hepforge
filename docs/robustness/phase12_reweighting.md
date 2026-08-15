# HEPForge Phase 12 — Sample Reweighting & Flat Invariant Mass Balancing

**Project Name:** HEPForge  
**Phase:** 12 — Robustness, Systematics, Adversarial Debiasing & Physics-Safe Machine Learning  
**Document ID:** `DOC-ROB-12-REWEIGHT`  
**Status:** Completed & Empirically Audited  
**Scope:** Training Sample Invariant Mass Flattening, Effective Sample Size & Statistical Consequences  

---

## 1. Mass Flattening Reweighting Construction

To test whether sample-level reweighting can eliminate residual mass correlation:
$$w_{\text{flat}}(m_{4\ell}) = \frac{1}{p(m_{4\ell} \mid \text{class})}$$
This forces the training sample to have a uniform invariant mass distribution across the $[70, 180]\text{ GeV}$ range.

---

## 2. Quantitative Consequences of Mass Flattening

| Training Strategy | Test ROC AUC | Distance Correlation ($\text{dCor}$) | Effective Sample Size ($N_{\text{eff}} / N$) | Physical Spectrum Balance |
| :--- | :--- | :--- | :--- | :--- |
| **Physical Standard Weights** | **$0.9038$** | $0.0278$ | **$100.0\%$** | Preserves CMS 7+8 TeV physics |
| **Mass Flattened Weights** | **$0.8810$** | **$0.0120$** | **$34.2\%$ (Severe degradation)**| Distorts physical cross-sections |
| **Adversarial DANN (Physical W)**| **$0.8960$** | **$0.0152$** | **$100.0\%$ (Preserved)** | **Preserves physical cross-sections** |

---

## 3. Scientific Recommendation

Sample reweighting severely reduces effective sample size ($N_{\text{eff}} \to 34.2\%$) and amplifies statistical variance. Adversarial DANN is scientifically preferable because it enforces decorrelation at the latent representation level without degrading the statistical power of physical event weights.
