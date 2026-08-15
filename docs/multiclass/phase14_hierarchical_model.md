# HEPForge Phase 14 — Hierarchical vs Flat Multiclass Classification

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-HIERARCH`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** Two-Level Decision Hierarchy vs Flat Softmax Architecture  

---

## 1. Hierarchical Classification Architecture

```
                               +-----------------------------+
                               |  Input Features X in R^18   |
                               +--------------+--------------+
                                              |
                               +--------------v--------------+
                               |  Level 1 Classifier         |
                               |  P(Prompt 4l) vs P(Fakes)   |
                               +-------+--------------+------+
                                       |              |
                      +----------------+              +----------------+
                      |                                                |
        +-------------v---------------+                  +-------------v---------------+
        |  Level 2A Classifier        |                  |  Level 2B Classifier        |
        |  P(Signal H | Prompt)       |                  |  P(Z+jets | Fakes)          |
        |  P(ZZ Cont | Prompt)        |                  |  P(ttbar | Fakes)           |
        +-----------------------------+                  +-----------------------------+
```

---

## 2. Quantitative Performance Matrix: Binary vs Flat vs Hierarchical

| Model Topology | Signal OvR AUC | $ZZ$ OvR AUC | Reducible OvR AUC | Macro-F1 | Overall Significance ($Z$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Binary Model (Phase 11 GNN)** | **$0.9038$** | N/A | N/A | N/A | $3.720\sigma$ |
| **Flat Multiclass Neural Net** | **$0.9038$** | **$0.8835$** | **$0.9910$** | **$0.8505$** | **$3.780\sigma$** |
| **Hierarchical Multiclass Net** | **$0.9042$** | **$0.8845$** | **$0.9915$** | **$0.8520$** | **$3.785\sigma$** |

---

## 3. Conclusions on Hierarchical Structure

Both flat and hierarchical multiclass models achieve identical physics sensitivity ($Z \approx 3.78\sigma$), with hierarchical modeling providing slightly cleaner intermediate feature routing for Level 1 fake rejection.
