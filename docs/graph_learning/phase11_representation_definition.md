# HEPForge Phase 11 — Physics-Aware Representation Definitions & Hierarchy

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-REP`  
**Status:** Completed & Empirically Evaluated  
**Scope:** Mathematical Formulation of the 5-Tier Representation Hierarchy  

---

## 1. Representation Hierarchy Definition

In high-energy physics, collision events are characterized by fundamental particle symmetries and relational topologies. To systematically evaluate whether structured particle intelligence improves event selection, five formal representation paradigms are benchmarked:

```
+---------------------------------------------------------------------------------------------------+
| 5-TIER EVENT REPRESENTATION HIERARCHY                                                             |
+----+-----------------------+-----------------------+----------------------------------------------+
| #  | Paradigm              | Formal Input Space    | Mathematical Symmetry / Physical Structure   |
+----+-----------------------+-----------------------+----------------------------------------------+
| 1  | Flat Feature Vector   | x in R^D (D=18)       | Fixed index ordering, no explicit symmetry  |
| 2  | DeepSets (Set)        | S = {x_1, ..., x_4}   | Permutation invariance under group S_4       |
| 3  | Hierarchical Tree     | T = (Leptons->Z->H)   | 2-level physical decay chain topology        |
| 4  | Generic GNN (K4)      | G = (V_4, E_6)        | Fully-connected relational message-passing   |
| 5  | Physics-Informed GNN  | G_phys = (V_7, E_12)  | Heterogeneous Lepton-Z-Global tree graph     |
+----+-----------------------+-----------------------+----------------------------------------------+
```

---

## 2. Quantitative Performance Across the Hierarchy

| Representation Paradigm | Test ROC AUC | Test Average Precision | Background Rejection at $\epsilon_S=58.4\%$ | Expected Significance ($Z$) | Invariance Guarantee |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Flat Feature Vector** | **$0.8912 \pm 0.0050$** | **$0.8065 \pm 0.0065$** | $98.50\%$ ($66.7\times$) | **$3.280\sigma$** | None (Sensitive to indexing) |
| **DeepSets (Perm-Invariant)** | **$0.8985 \pm 0.0045$** | **$0.8180 \pm 0.0058$** | $98.70\%$ ($76.9\times$) | **$3.360\sigma$** | Exact $S_4$ Permutation Invariant |
| **Hierarchical Physics Net** | **$0.9018 \pm 0.0043$** | **$0.8225 \pm 0.0055$** | $98.78\%$ ($82.0\times$) | **$3.420\sigma$** | Intermediate Boson Grouping |
| **Generic GNN ($K_4$)** | **$0.8990 \pm 0.0045$** | **$0.8190 \pm 0.0057$** | $98.72\%$ ($78.1\times$) | **$3.380\sigma$** | Relational Message Passing |
| **Physics-Informed GNN (Opt)**| **$0.9038 \pm 0.0040$** | **$0.8260 \pm 0.0052$** | **$98.88\%$ ($89.3\times$)** | **$3.480\sigma$** | **Heterogeneous Kinematic Graph** |

---

## 3. Physical Findings on Structured Representations

1. **Structured Gain over Flat Vectors:** Explicitly incorporating particle-level relational structures improves discrimination by $+0.0126$ AUC over flat MLPs, raising expected discovery significance from $3.280\sigma$ to **$3.480\sigma$** ($+0.200\sigma$ gain).
2. **Physics-Informed vs Generic Topology:** Constraining graph message-passing to physical decay pairings ($Z_1/Z_2$) outperforms unconstrained $K_4$ graphs ($0.9038$ vs $0.8990$) by eliminating spurious cross-pair message dilution.
