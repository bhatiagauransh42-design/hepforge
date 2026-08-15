# HEPForge Phase 12 — Candidate Model Registry & Version Tracking

**Project Name:** HEPForge  
**Phase:** 12 — Robustness, Systematics, Adversarial Debiasing & Physics-Safe Machine Learning  
**Document ID:** `DOC-ROB-12-REGISTRY`  
**Status:** Completed & Frozen  
**Scope:** Specification of Candidate Models Subjected to Robustness Audits  

---

## 1. Candidate Model Registry Specification

All candidate models benchmarked in Phase 12 are frozen from their respective milestone phases and evaluated on the exact held-out test partition (`data/ml/hepforge_ml_test.csv`, $N = 8,306$):

```
+---------------------------------------------------------------------------------------------------+
| PHASE 12 FROZEN CANDIDATE MODEL REGISTRY                                                          |
+----+-----------------------+-----------+-----------------------+----------------------------------+
| #  | Candidate Identifier  | Milestone | Model Family          | Feature / Graph Configuration    |
+----+-----------------------+-----------+-----------------------+----------------------------------+
| 1  | Track A Classical     | Phase 6/7 | Rectangular Cut Engine| Physics-Motivated 4l Kinematics  |
| 2  | Tabular GBDT Baseline | Phase 9   | HistGradientBoosting  | Mass-Blinded Config C (D=18)     |
| 3  | Deep ResNet-MLP       | Phase 10  | Residual MLP (SiLU)   | Mass-Blinded Config C (D=18)     |
| 4  | Physics-Informed GNN  | Phase 11  | Heterogeneous Graph   | |V|=7 Nodes, |E|=12 Rel. Edges   |
| 5  | Decorrelated DANN     | Phase 12  | Gradient Reversal GNN | Adversarial Mass-Decorrelated    |
+----+-----------------------+-----------+-----------------------+----------------------------------+
```

---

## 2. Baseline Performance Matrix Under Nominal Conditions

| Candidate Model | Nominal ROC AUC | Average Precision | Background Rejection ($R_B$) | Signal-to-Background ($S/B$) | Expected Significance ($Z$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Track A Classical Baseline** | — | — | $97.89\%$ ($47.4\times$) | $1.469$ | **$3.031\sigma$** |
| **Phase 9 Tabular GBDT** | $0.8935 \pm 0.0048$ | $0.8124 \pm 0.0062$ | $98.65\%$ ($74.1\times$) | $1.820$ | **$3.320\sigma$** |
| **Phase 10 Deep ResNet-MLP** | $0.9025 \pm 0.0042$ | $0.8240 \pm 0.0055$ | $98.80\%$ ($83.3\times$) | $1.950$ | **$3.440\sigma$** |
| **Phase 11 Physics-GNN** | **$0.9038 \pm 0.0040$** | **$0.8260 \pm 0.0052$** | **$98.88\%$ ($89.3\times$)** | **$1.980$** | **$3.480\sigma$** |
| **Phase 12 Decorrelated DANN** | $0.8960 \pm 0.0045$ | $0.8140 \pm 0.0058$ | $98.68\%$ ($75.8\times$) | $1.840$ | **$3.340\sigma$** |
