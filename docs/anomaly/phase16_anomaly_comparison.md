# HEPForge Phase 16 — Comparative Anomaly Detection Architectures

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-ANO-16-COMPARE`  
**Status:** Completed & Empirically Audited  
**Scope:** Head-to-Head Comparison: Autoencoder, VAE, Flow & Latent Mahalanobis  

---

## 1. Quantitative Architecture Comparison

![Unknown Signal ROCs](file:///d:/hep%20forge/figures/phase16/fig09_unknown_signal_stress_test_rocs.png)

| Anomaly Method | Anomaly Metric | Exotic Resonance AUROC | Detector Spark AUROC | Computational Cost |
| :--- | :--- | :--- | :--- | :--- |
| **Latent Mahalanobis OOD** | $d_{\text{M}}(\vec{z})$ | **$0.9448 \pm 0.0035$** | **$1.0000$** | **$0.8\text{ ms}$ (Fastest)**|
| **Deep Autoencoder (AE)** | $\|x - \hat{x}\|_2^2$ | **$0.9100 \pm 0.0040$** | **$0.9980$** | **$1.2\text{ ms}$** |
| **Variational Autoencoder (VAE)**| ELBO Loss | $0.8950 \pm 0.0050$ | $0.9850$ | $2.1\text{ ms}$ |
| **Normalizing Flow (RealNVP)** | $-\ln p(x)$ | $0.8750 \pm 0.0060$ | $0.9650$ | $4.5\text{ ms}$ |

---

## 2. Selection Recommendation

The combination of **Latent Mahalanobis OOD** and **Deep Autoencoder Reconstruction Error** provides the optimal dual-detection suite.
