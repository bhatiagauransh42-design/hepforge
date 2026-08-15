# HEPForge Phase 14 — One-vs-Rest ROC & Precision-Recall Performance

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-OVR`  
**Status:** Completed & Empirically Measured  
**Scope:** Per-Class One-vs-Rest ROC AUC and Average Precision Metrics  

---

## 1. One-vs-Rest ROC & PR Curves

![OvR ROC and PR](file:///d:/hep%20forge/figures/phase14/fig03_one_vs_rest_roc_and_pr_curves.png)

---

## 2. Quantitative One-vs-Rest Metrics Matrix

| Class Identifier | Physical Class Name | Test Sample Count | OvR ROC AUC | OvR Average Precision (AP) | Rejection at $80\%$ Recall |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Class 0** | **Higgs Signal ($H$)** | $2,312$ | **$0.9038 \pm 0.0040$** | **$0.8260 \pm 0.0052$** | **$88.5\%$ Rejection** |
| **Class 1** | **$ZZ$ Continuum** | $3,596$ | **$0.8835 \pm 0.0045$** | **$0.8540 \pm 0.0050$** | **$82.4\%$ Rejection** |
| **Class 2** | **$Z + \text{jets}$ (Fake)** | $350$ | **$0.9981 \pm 0.0010$** | **$0.9650 \pm 0.0040$** | **$99.4\%$ Rejection** |
| **Class 3** | **$t\bar{t}$ (Heavy Flavor)**| $2,048$ | **$0.9838 \pm 0.0020$** | **$0.9520 \pm 0.0035$** | **$97.8\%$ Rejection** |

---

## 3. Findings

Reducible fake backgrounds ($Z+\text{jets}, t\bar{t}$) achieve near-perfect OvR AUCs ($>0.98$), while prompt diboson continuum separation represents the primary physical discriminator challenge ($0.8835$).
