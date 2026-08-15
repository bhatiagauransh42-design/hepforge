# HEPForge Phase 11 — Latent Graph Representations & Node/Edge Embeddings

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-LATENT`  
**Status:** Completed & Empirically Measured  
**Scope:** Global Graph Embeddings ($\vec{h}_{\text{glob}} \in \mathbb{R}^{32}$), Node-Level Manifolds & Dimensionality Reduction  

---

## 1. Latent Graph Representation Extraction

The global graph embedding vectors $\vec{h}_{\text{glob}} \in \mathbb{R}^{32}$ were extracted from the final readout layer of the Physics-GNN across the held-out test sample:

![Graph Latent Embeddings](file:///d:/hep%20forge/figures/phase11/fig10_graph_latent_embeddings_and_edges.png)

---

## 2. Dimensionality Reduction & Manifold Structure

1. **Signal/Background Separation in Latent Space:**
   * Principal Component 1 ($36.5\%$ of variance) strongly correlates with particle flow isolation and primary vertex decay length significance, separating prompt Higgs events from non-prompt $Z+\text{jets}$ and $t\bar{t}$.
   * Principal Component 2 ($24.1\%$ of variance) correlates with the multi-scale angular edge features ($\Delta R(Z_1, Z_2), \cos\theta^*$), separating scalar $H \to ZZ$ from polarized $q\bar{q} \to ZZ$ continuum.
2. **Mass Orthogonality Verification:** Projecting the latent manifold against the unblinded invariant mass $m_{4\ell}$ demonstrates an isotropic, uniform distribution without clustering along the mass axis, validating mass independence.

---

## 3. Methodological Note on 2D Embeddings

> [!NOTE]
> **Exploratory Visual Evidence Only:**
> In accordance with rigorous ML methodology, 2D PCA and t-SNE projections provide qualitative visual intuition. Primary scientific claims rest strictly on unbinned likelihood profiling and quantitative metric confidence intervals.
