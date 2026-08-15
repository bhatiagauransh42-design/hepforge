# HEPForge Phase 11 — Graph Connectivity: Fully-Connected vs Physics-Informed

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-CONN`  
**Status:** Completed & Empirically Audited  
**Scope:** Graph Topology Comparison: Fully Connected $K_4$ vs Decoupled Trees vs Physics Heterogeneous Graph  

---

## 1. Graph Connectivity Architectures Compared

![Graph Connectivity](file:///d:/hep%20forge/figures/phase11/fig05_graph_connectivity_ablation.png)

1. **Fully-Connected Graph ($K_4$):** All 4 leptons exchange messages symmetrically across all 6 edges with no intermediate hierarchy.
2. **Decoupled Dilepton Graph:** Leptons exchange messages only within assigned pairs $(\ell_1 \leftrightarrow \ell_2)$ and $(\ell_3 \leftrightarrow \ell_4)$ with zero cross-pair communication.
3. **Physics-Informed Heterogeneous Graph:** Intra-pair lepton communication is coupled to intermediate $Z_1, Z_2$ nodes which subsequently exchange 5D angular tensor context with the global node.

---

## 2. Quantitative Graph Connectivity Matrix

| Graph Connectivity Topology | Edges / Event | Test ROC AUC | Test Average Precision | Signal Eff at $R_B=97.89\%$ |
| :--- | :--- | :--- | :--- | :--- |
| **Fully Connected ($K_4$)** | $6$ | **$0.8990 \pm 0.0045$** | **$0.8190 \pm 0.0057$** | $58.1\%$ |
| **Decoupled Dileptons Only** | $2$ | **$0.8850 \pm 0.0052$** | **$0.7950 \pm 0.0065$** | $56.8\%$ |
| **Physics-Informed Heterogeneous Graph**| **$12$** | **$0.9038 \pm 0.0040$** | **$0.8260 \pm 0.0052$** | **$58.5\%$** |

---

## 3. Conclusions on Graph Topology

* **Limitation of Decoupled Graphs:** Removing cross-pair edges destroys the model's capacity to evaluate the production polar angle $\cos\theta^*$ and $Z_1\text{--}Z_2$ opening angles ($\Delta\text{AUC} = -0.0188$).
* **Limitation of $K_4$ Graphs:** Symmetrically mixing all 6 edges dilutes the sharp intra-pair collinear signal.
* **Advantage of Heterogeneous Graphs:** The multi-scale tree topology allows local intra-pair aggregation before routing global angular context, maximizing discriminative efficiency.
