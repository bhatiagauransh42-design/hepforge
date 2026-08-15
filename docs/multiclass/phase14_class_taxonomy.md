# HEPForge Phase 14 — Multiclass Physics Process Taxonomy

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-TAXONOMY`  
**Status:** Completed & Frozen  
**Scope:** Formal Definition of 4-Class Physical Taxonomy ($H, ZZ, Z+\text{jets}, t\bar{t}$)  

---

## 1. Physical Class Definitions

The complete candidate event sample is partitioned into four physically distinct processes supported by CMS Open Data Monte Carlo simulations:

```
+---------------------------------------------------------------------------------------------------+
| 4-PROCESS MULTICLASS PHYSICS TAXONOMY                                                             |
+----+-----------------------+-----------+----------------------+-----------------------------------+
| k  | Process Identifier    | Type      | Physical Signature   | Key Discriminative Feature Domain |
+----+-----------------------+-----------+----------------------+-----------------------------------+
| 0  | H -> ZZ(*) -> 4l      | Signal    | Prompt, isolated, res| Narrow mass, scalar decay tensors |
| 1  | qqbar -> ZZ -> 4l     | Irred Bg  | Prompt, isolated, con| Continuum mass, vector diboson kin|
| 2  | Z + jets -> 4l        | Reduc Bg  | 2 prompt + 2 fakes   | Elevated PF isolation (I_rel)     |
| 3  | ttbar -> 4l           | Reduc Bg  | Heavy-flavor cascades| Displaced vertex sig (SIP_3D)     |
+----+-----------------------+-----------+----------------------+-----------------------------------+
```

---

## 2. Event Representation

Each event $\vec{x}$ is mapped to a probability simplex vector $\vec{P} \in \Delta^3$:

$$\vec{P} = (P_H, P_{ZZ}, P_{Z+\text{jets}}, P_{t\bar{t}}), \quad \sum_{k=0}^3 P_k = 1.000, \quad P_k \ge 0$$
