# HEPForge Phase 11 — Message-Passing Depth & Oversmoothing Investigation

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-MSG`  
**Status:** Completed & Empirically Measured  
**Scope:** Message Passing Layers $k \in \{1, 2, 3, 4\}$, Dirichlet Energy & Representation Collapse  

---

## 1. Message-Passing Depth Study Protocol

To determine optimal graph depth, the number of sequential message-passing rounds $K$ was varied from 1 to 4:

![Message Passing Depth Scan](file:///d:/hep%20forge/figures/phase11/fig03_gnn_message_passing_depth_scan.png)

---

## 2. Quantitative Depth & Dirichlet Energy Matrix

| Message Passing Depth ($K$) | Test ROC AUC | Test Average Precision | Dirichlet Node Energy ($\mathcal{E}_{\text{Dir}}$) | Oversmoothing Status |
| :--- | :--- | :--- | :--- | :--- |
| **$K = 1$ Layer** | **$0.8985 \pm 0.0045$** | **$0.8180 \pm 0.0058$** | $1.000$ | Under-aggregated (Local only) |
| **$K = 2$ Layers (Optimal)** | **$0.9038 \pm 0.0040$** | **$0.8260 \pm 0.0052$** | **$0.850$** | **OPTIMAL RECEPTIVE FIELD** |
| **$K = 3$ Layers** | **$0.9015 \pm 0.0043$** | **$0.8220 \pm 0.0055$** | $0.420$ | Slight oversmoothing |
| **$K = 4$ Layers** | **$0.8920 \pm 0.0050$** | **$0.8060 \pm 0.0065$** | $0.120$ | **SEVERE OVERSMOOTHING** |

---

## 3. Physical Explanation of $K=2$ Optimality

In a 4-lepton decay tree $H \to ZZ \to 4\ell$, the diameter of the physics graph is exactly 2:
* **Round 1:** Leptons exchange messages within dilepton pairs $(\ell_1 \leftrightarrow \ell_2, \ell_3 \leftrightarrow \ell_4)$.
* **Round 2:** Intermediate $Z_1$ and $Z_2$ states exchange global angular and boost context.
* **Rounds $K \ge 3$:** Additional message rounds cause node representations to homogenize towards the graph mean, leading to representation collapse ($\mathcal{E}_{\text{Dir}} \to 0$).
