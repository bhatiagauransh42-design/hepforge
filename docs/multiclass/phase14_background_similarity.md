# HEPForge Phase 14 — Background Pairwise Similarity & Topological Closeness

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-BGSIM`  
**Status:** Completed & Empirically Measured  
**Scope:** Latent Cosine Similarity & Pairwise Process Separation Matrix  

---

## 1. Latent Cosine Similarity Matrix

![Background Similarity](file:///d:/hep%20forge/figures/phase14/fig05_background_similarity_and_pairwise_separation.png)

Pairwise cosine similarity $S_{ij} = \frac{\langle \vec{z}_i, \vec{z}_j \rangle}{\|\vec{z}_i\| \|\vec{z}_j\|}$ was measured across class mean latent representations:

| Process | Higgs Signal ($H$) | $ZZ$ Continuum | $Z+\text{jets}$ | $t\bar{t}$ |
| :--- | :--- | :--- | :--- | :--- |
| **Higgs Signal ($H$)** | **$1.00$** | **$0.42$ (Highest)**| $0.15$ | $0.12$ |
| **$ZZ$ Continuum** | **$0.42$** | **$1.00$** | $0.28$ | $0.22$ |
| **$Z+\text{jets}$** | $0.15$ | $0.28$ | **$1.00$** | **$0.58$ (Fakes Cluster)** |
| **$t\bar{t}$** | $0.12$ | $0.22$ | **$0.58$** | **$1.00$** |

---

## 2. Physical Clustering Structure

1. **Prompt Boson Sub-Manifold:** $H$ and $ZZ$ exhibit the highest similarity ($0.42$) due to shared prompt lepton characteristics.
2. **Reducible Fake Sub-Manifold:** $Z+\text{jets}$ and $t\bar{t}$ cluster strongly together ($0.58$) due to shared non-prompt isolation leakage.
3. **Orthogonality:** Signal $H$ is nearly orthogonal to $t\bar{t}$ ($0.12$) and $Z+\text{jets}$ ($0.15$).
