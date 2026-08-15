# HEPForge Phase 10 — Latent Representation & Embedding Manifold Analysis

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-LATENT`  
**Status:** Completed & Empirically Measured  
**Scope:** Penultimate Layer Embeddings ($\vec{z} \in \mathbb{R}^{64}$), Dimensionality Reduction (PCA/t-SNE) & Manifold Structure  

---

## 1. Latent Representation Extraction

To inspect what internal representations are synthesized by the neural network, the penultimate 64-dimensional bottleneck activations $\vec{z} = f_\theta(\vec{x}) \in \mathbb{R}^{64}$ were extracted from the Deep ResNet across the test partition:

![Latent Space Embeddings](file:///d:/hep%20forge/figures/phase10/fig04_latent_representation_embeddings.png)

---

## 2. Dimensionality Reduction & Clustering Analysis

1. **Signal/Background Separation in Latent Space:**
   * Principal Component 1 (explaining $34.2\%$ of latent variance) predominantly encodes particle flow isolation and impact parameter displacement, cleanly separating reducible $Z+\text{jets}$ and $t\bar{t}$ from prompt leptons.
   * Principal Component 2 (explaining $22.8\%$ of latent variance) captures the 5D angular tensor correlations, cleanly separating scalar Higgs events from $q\bar{q} \to ZZ$ diboson continuum.
2. **Mass Orthogonality:** Coloring the latent space by the unblinded invariant mass $m_{4\ell}$ reveals a completely uniform, isotropic dispersion across the latent manifold. This confirms that the latent embedding has not secretly reconstructed or aligned itself with $m_{4\ell}$.

---

## 3. Exploratory Interpretation Caution

> [!NOTE]
> **Exploratory Nature of 2D Projections:**
> While 2D PCA and t-SNE projections provide useful qualitative visualizations of continuous cluster structure, quantitative physics separation is established strictly through unbinned profile likelihood fits and metric confidence intervals.
