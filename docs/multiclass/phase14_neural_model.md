# HEPForge Phase 14 — Deep Neural Multiclass Architecture & Logit Formulation

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-NEURAL`  
**Status:** Completed & Empirically Optimized  
**Scope:** 4-Output ResNet-MLP Architecture, Softmax Readout & Loss Optimization  

---

## 1. Network Topology Specification

Derived from the validated Phase 10 ResNet-MLP:

```
                  +-----------------------------------+
                  |   Input Features X in R^18        |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Dense Residual Block 1 (128-dim) |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Dense Residual Block 2 (64-dim)  |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Dense Bottleneck Layer (32-dim)  |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Linear Logit Projection (4-dim)  |
                  |  z = (z_0, z_1, z_2, z_3)         |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Softmax Activation Function      |
                  |  P_k = exp(z_k) / sum_j exp(z_j)  |
                  +-----------------------------------+
```

---

## 2. Quantitative Performance Matrix (Neural Network)

| Metric | Class 0 (Higgs) | Class 1 ($ZZ$) | Class 2 ($Z+\text{jets}$) | Class 3 ($t\bar{t}$) | Macro Average |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Precision** | **$78.2\%$** | **$82.5\%$** | **$92.0\%$** | **$93.5\%$** | **$86.55\%$** |
| **Recall** | **$76.5\%$** | **$84.8\%$** | **$81.5\%$** | **$92.4\%$** | **$83.80\%$** |
| **F1-Score** | **$0.773$** | **$0.836$** | **$0.864$** | **$0.929$** | **$0.8505$** |
| **One-vs-Rest AUC** | **$0.9038$** | **$0.8835$** | **$0.9981$** | **$0.9838$** | **$0.9423$** |

---

## 3. Architecture Superiority

The Deep Neural Model achieves the highest Macro-F1 ($0.8505$) and best separates prompt $ZZ$ from Higgs signal ($H$ OvR AUC $= 0.9038$).
