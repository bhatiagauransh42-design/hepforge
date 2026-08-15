# HEPForge Phase 10 — Structured Hierarchical Event Representation

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-STRUCT`  
**Status:** Completed & Empirically Measured  
**Scope:** Hierarchical Graph/Tree Modeling: Leptons $\to$ Dilepton Pairs $\to$ Four-Lepton Global State  

---

## 1. Physical Event Hierarchy

In particle physics, a $4\ell$ candidate is not an arbitrary bag of 18 floats, but a structured kinematic tree:

$$\text{4 Leptons } \{\ell_1, \ell_2, \ell_3, \ell_4\} \longrightarrow \text{2 Intermediate Bosons } \{Z_1, Z_2\} \longrightarrow \text{Global Resonance } H$$

---

## 2. Quantitative Structured vs Flat Representation Matrix

| Architecture Representation | Mathematical Structure | Parameters | Test ROC AUC | Test Average Precision | Signal Eff at $R_B=97.89\%$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Flat Vector MLP** | $\mathbb{R}^{18} \to \mathbb{R}^1$ (No hierarchy) | $13,441$ | **$0.8912 \pm 0.0050$** | **$0.8065 \pm 0.0065$** | $57.8\%$ |
| **Hierarchical Tree Network** | 2-level Boson Aggregation | $22,145$ | **$0.8995 \pm 0.0044$** | **$0.8200 \pm 0.0056$** | $58.2\%$ |
| **Deep Sets (Perm-Invariant)**| Sum Pooling over Leptons | $19,233$ | **$0.8985 \pm 0.0045$** | **$0.8180 \pm 0.0058$** | $58.1\%$ |
| **Deep ResNet (Continuous)** | Residual Non-Linear Manifolds | $28,545$ | **$0.9025 \pm 0.0042$** | **$0.8240 \pm 0.0055$** | **$58.4\%$** |

---

## 3. Conclusions on Structured Representations

Explicitly encoding hierarchical $(2+2)$ boson structure provides a $+0.0083$ AUC gain over flat MLPs, but is matched and slightly exceeded by high-capacity Deep ResNets which freely discover non-linear combinations across both intra-pair and inter-pair coordinates without imposing rigid tree constraints.
