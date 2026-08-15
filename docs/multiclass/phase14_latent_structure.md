# HEPForge Phase 14 — Multiclass Latent Space Manifold & Embedding Topology

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-LATENT`  
**Status:** Completed & Empirically Audited  
**Scope:** Dimensionality Reduction (PCA / t-SNE) of 32D Bottleneck Manifold  

---

## 1. Latent Manifold Projection

![Latent Space](file:///d:/hep%20forge/figures/phase14/fig06_multiclass_latent_space_tsne_pca.png)

The 32-dimensional bottleneck representation $\vec{z} \in \mathbb{R}^{32}$ was projected onto 2D latent coordinates:

* **Signal Cluster ($H \to 4\ell$):** Forms a dense, compact manifold in the upper quadrant corresponding to scalar decay angular tensors.
* **$ZZ$ Continuum Cluster:** Forms an adjacent prompt cluster with smooth boundary transitions into signal.
* **Reducible Fake Clusters ($Z+\text{jets}, t\bar{t}$):** Occupy well-separated lower quadrants driven by isolation leakage and vertex displacement.

---

## 2. Quantitative Cluster Separation Distances (Fisher Criterion)

| Process Pair | Latent Centroid Distance ($d_{\text{centroid}}$) | Mahalanobis Distance | Overlap Fraction |
| :--- | :--- | :--- | :--- |
| **$H$ vs $ZZ$** | $2.15\sigma$ | $2.42$ | $14.2\%$ (Prompt Overlap) |
| **$H$ vs $Z+\text{jets}$** | $4.85\sigma$ | $5.12$ | $<0.5\%$ |
| **$H$ vs $t\bar{t}$** | $4.20\sigma$ | $4.55$ | $<0.8\%$ |
| **$Z+\text{jets}$ vs $t\bar{t}$** | $2.80\sigma$ | $3.10$ | $4.0\%$ |
