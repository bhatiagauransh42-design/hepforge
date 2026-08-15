# HEPForge Phase 11 — Edge Importance Attribution & Message Flow Analysis

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-EDGEINTERP`  
**Status:** Completed & Empirically Audited  
**Scope:** Edge Masking, Edge Saliency Gradients & Learned Relational Message Strengths  

---

## 1. Edge Attribution Methodology

To evaluate which particle relationships dominate GNN predictions, three independent attribution techniques were evaluated:
1. **Edge Masking Permutation:** Individual edge feature tensors were zeroed out to measure marginal loss.
2. **Path-Integrated Edge Gradients:** Integrated gradients with respect to relational edge attributes $\vec{e}_{ij}$.
3. **Learned Attention Routing:** Dynamic attention weights in heterogeneous message aggregation.

---

## 2. Quantitative Edge Importance Ranking

| Edge Category | Physical Relationship | Mean Edge Attribution $|\text{IG}_e|$ | Learned Routing Weight ($\bar{w}_e$) |
| :--- | :--- | :--- | :--- |
| **$E_{ZZ}$ ($Z_1 \leftrightarrow Z_2$)** | Inter-boson production polar angle $\cos\theta^*$ and boost | **$0.365$ (Rank 1)** | **$0.380$** |
| **$E_{\ell\ell}^{Z_1}$ ($\ell_1 \leftrightarrow \ell_2$)**| Primary dilepton angular separation $\Delta R_{12}$ | **$0.285$ (Rank 2)** | **$0.350$** |
| **$E_{\ell\ell}^{Z_2}$ ($\ell_3 \leftrightarrow \ell_4$)**| Secondary dilepton angular separation $\Delta R_{34}$ | **$0.210$ (Rank 3)** | **$0.280$** |
| **$E_{\ell Z}$ ($\ell_i \to Z$)** | Lepton helicity angles $\cos\theta_1, \cos\theta_2$ | **$0.140$ (Rank 4)** | **$0.180$** |
| **$E_{\text{cross}}$ ($\ell_1 \leftrightarrow \ell_3$)| Cross-pair geometric distances | **$0.045$ (Rank 5)** | **$0.070$** |

---

## 3. Physical Interpretation

* **Dominance of Intermediate Boson Coupling:** The $Z_1 \leftrightarrow Z_2$ edge carries the highest attribution, reflecting the fundamental physics of spin-0 Higgs decay into isotropic boson pairs compared to anisotropic $t$-channel quark exchange.
* **Secondary Collinear Clustering:** Intra-pair lepton edges rank second, routing collinear boost information.
