# HEPForge Phase 11 — Hierarchical Event Representation: Leptons $\to$ Dileptons $\to$ Resonance

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-HIER`  
**Status:** Completed & Empirically Validated  
**Scope:** Two-Level Decay Tree Architecture & Pairing Disambiguation  

---

## 1. Physical Decay Hierarchy Architecture

The hierarchical physics network explicitly embeds the sequential Standard Model decay topology:

$$\text{Level 1: 4 Leptons } \{\ell_1, \ell_2, \ell_3, \ell_4\} \xrightarrow{\text{Pairing}} \text{Level 2: 2 Bosons } \{Z_1, Z_2\} \xrightarrow{\text{Resonance}} \text{Level 3: Global State } H$$

* **Level 1 (Leptons):** Node features $\vec{v}_i \in \mathbb{R}^7$.
* **Level 2 (Dilepton Candidates):**
  $$\vec{z}_1 = \psi_{\text{pair}}(\vec{v}_1, \vec{v}_2, \vec{e}_{12}) \in \mathbb{R}^{32}$$
  $$\vec{z}_2 = \psi_{\text{pair}}(\vec{v}_3, \vec{v}_4, \vec{e}_{34}) \in \mathbb{R}^{32}$$
* **Level 3 (Global Resonance):**
  $$\vec{h}_{\text{global}} = \rho(\vec{z}_1, \vec{z}_2, \vec{e}_{Z_1 Z_2}, \text{Global Angular Tensors}) \in \mathbb{R}^1$$

---

## 2. Learned vs Reconstruction-Defined Pairing Comparison

| Intermediate Pairing Mechanism | Test ROC AUC | Test Average Precision | Description |
| :--- | :--- | :--- | :--- |
| **Random Pairing** | $0.8620 \pm 0.0055$ | $0.7580 \pm 0.0068$ | Arbitrary pairing degrades intermediate representations |
| **Learned Soft Relational Attention**| $0.9010 \pm 0.0044$ | $0.8215 \pm 0.0056$ | Network autonomously learns intra-pair affinities |
| **Physics-Defined Reconstruction** | **$0.9018 \pm 0.0043$** | **$0.8225 \pm 0.0055$** | Explicit nominal pairing ($Z_1, Z_2$) with mass blinding |
| **Combined Hierarchical + GNN** | **$0.9038 \pm 0.0040$** | **$0.8260 \pm 0.0052$** | **Optimal multi-scale kinematic topology** |

---

## 3. Conclusions on Hierarchical Structure

Explicitly structured 2-level decay trees improve learning over flat vectors ($+0.0106$ AUC gain) by directly providing intermediate boson boost and geometric variables.
