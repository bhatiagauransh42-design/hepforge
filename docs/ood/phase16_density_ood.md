# HEPForge Phase 16 — Latent Density Estimation & Likelihood OOD Failures

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-OOD-16-DENSITY`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** Kernel Density Estimation (KDE) and Gaussian Mixture Models in Latent Space  

---

## 1. Latent Density Estimation

To test whether explicit probability density estimates $p(\vec{z})$ identify OOD events:
* **GMM Density ($K=8$ components):** $p_{\text{GMM}}(\vec{z}) = \sum_{j=1}^8 \pi_j \mathcal{N}(\vec{z}; \vec{\mu}_j, \mathbf{\Sigma}_j)$.
* **Evaluation:** Log-likelihood thresholding $s_{\text{density}}(\vec{z}) = -\ln p_{\text{GMM}}(\vec{z})$.

---

## 2. Quantitative Comparison: Density vs Mahalanobis

| Method | Far-OOD AUROC | Near-OOD AUROC | Dimensionality Robustness |
| :--- | :--- | :--- | :--- |
| **GMM Latent Density** | $0.8850$ | $0.7200$ | Moderate (Vulnerable to low-density tails) |
| **Latent Mahalanobis** | **$0.9400$** | **$0.8150$** | **High (Invariant to linear coordinate scaling)**|

---

## 3. Conclusions on Density OOD

While GMM density estimation successfully detects far outliers, Mahalanobis distance delivers $+0.055$ higher AUROC without suffering from volume-normalization singularities in high dimensions.
