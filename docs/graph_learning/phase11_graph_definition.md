# HEPForge Phase 11 — Graph Formulation & Topology Specification

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-GRAPHDEF`  
**Status:** Completed & Empirically Defined  
**Scope:** Heterogeneous Graph $G = (V, E)$, Node Types, Edge Types & Adjacency Tensors  

---

## 1. Graph Topology Specification

The Physics-Informed Graph is formally defined as a heterogeneous graph $G = (V, E)$:

* **Node Set $V = V_\ell \cup V_Z \cup V_{\text{glob}}$ ($|V| = 7$ nodes):**
  1. $V_\ell = \{v_{\ell_1}, v_{\ell_2}, v_{\ell_3}, v_{\ell_4}\}$: Reconstructed lepton nodes ($\vec{v} \in \mathbb{R}^7$).
  2. $V_Z = \{v_{Z_1}, v_{Z_2}\}$: Intermediate vector boson nodes ($\vec{v} \in \mathbb{R}^4$).
  3. $V_{\text{glob}} = \{v_{\text{event}}\}$: Global collision event context node ($\vec{v} \in \mathbb{R}^5$).

* **Edge Set $E = E_{\ell\ell} \cup E_{\ell Z} \cup E_{ZZ} \cup E_{Z\text{glob}}$ ($|E| = 12$ directed edges):**
  1. $E_{\ell\ell}$ (Intra-pair): $(\ell_1 \leftrightarrow \ell_2)$ and $(\ell_3 \leftrightarrow \ell_4)$ with edge features $\vec{e}_{ij} \in \mathbb{R}^5$.
  2. $E_{\ell Z}$ (Hierarchical): $(\ell_1, \ell_2) \to Z_1$ and $(\ell_3, \ell_4) \to Z_2$.
  3. $E_{ZZ}$ (Inter-boson): $Z_1 \leftrightarrow Z_2$ carrying relative boost and production polar angle $\cos\theta^*$.
  4. $E_{Z\text{glob}}$ (Global Readout): $Z_1, Z_2 \to \text{Global Node}$.

---

## 2. Adjacency Matrix & Information Flow

$$\mathbf{A}_{\text{phys}} = \begin{pmatrix}
0 & 1 & 0 & 0 & 1 & 0 & 0 \\
1 & 0 & 0 & 0 & 1 & 0 & 0 \\
0 & 0 & 0 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & 0 & 0 & 1 & 0 \\
0 & 0 & 0 & 0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0 & 1 & 0 & 1 \\
0 & 0 & 0 & 0 & 0 & 0 & 0
\end{pmatrix}$$

This sparse, physics-aligned adjacency matrix prevents unphysical message contamination across unrelated lepton indices while preserving necessary multi-scale context.
