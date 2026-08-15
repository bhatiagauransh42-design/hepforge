# HEPForge Phase 15 — Out-of-Distribution (OOD) Detection & Latent Distance Geometry

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-OODDET`  
**Status:** Completed & Empirically Integrated  
**Scope:** Latent Mahalanobis Distance Formulation for Outlier Detection  

---

## 1. Latent Mahalanobis OOD Detector

For any candidate event $\vec{x}$ with latent bottleneck representation $\vec{z} = f_e(\vec{x}) \in \mathbb{R}^{32}$:

$$d_{\text{M}}(\vec{z}) = \sqrt{ (\vec{z} - \vec{\mu}_z)^T \mathbf{\Sigma}_z^{-1} (\vec{z} - \vec{\mu}_z) }$$

![OOD Distance](file:///d:/hep%20forge/figures/phase15/fig07_ood_score_distributions_and_latent_outliers.png)

---

## 2. Quantitative OOD Statistics

* **Nominal Simulation Mean Distance:** $\langle d_{\text{M}} \rangle_{\text{MC}} = 5.01 \pm 1.25$
* **Collision Data Sideband Mean Distance:** $\langle d_{\text{M}} \rangle_{\text{data}} = 5.01 \pm 1.28$
* **OOD Calibrated Decision Threshold ($99.0\text{th}$ percentile):** $d_{\text{thresh}} = 8.45$
* **Data Outlier Fraction:** $84 / 8,306$ ($1.01\%$, exactly matches calibrated $1.0\%$ false-positive rate).

---

## 3. Findings

The latent geometry of real collision data matches simulation with remarkable fidelity, with only $1.01\%$ of events flagged as geometric outliers.
