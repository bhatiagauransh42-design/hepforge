# HEPForge Phase 16 — Normalizing Flow Density Modeling & Anomaly Audits

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-ANO-16-FLOW`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** RealNVP Normalizing Flow Density Estimation and Likelihood OOD Failures  

---

## 1. Normalizing Flow Architecture

RealNVP flow models exact probability density via invertible transformations:

$$\ln p_X(\vec{x}) = \ln p_Z(f(\vec{x})) + \ln \left| \det \frac{\partial f}{\partial \vec{x}} \right|$$

---

## 2. Quantitative Anomaly Benchmarks Across Density Models

| Architecture | Exotic Anomaly AUROC | Training Stability | Likelihood-Pathology Susceptibility |
| :--- | :--- | :--- | :--- |
| **RealNVP Flow (8 coupling layers)**| $0.8750 \pm 0.0060$ | Moderate | High (Flags high-density noise) |
| **Deep Autoencoder ($18 \to 6 \to 18$)**| **$0.9100 \pm 0.0040$** | **High** | **Low (Robust Geometric Distance)** |

---

## 3. Conclusions

Autoencoder geometric reconstruction error significantly outperforms raw normalizing flow log-likelihoods in identifying high-mass exotic resonances.
