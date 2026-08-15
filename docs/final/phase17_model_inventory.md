# HEPForge Phase 17 — Master Machine Learning Model Inventory

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DOC-FINAL-17-INVENTORY`  
**Status:** Completed & Audited  
**Scope:** Complete Ledger of All ML Models Investigated Across Phases 9–16  

---

## 1. Master Model Ledger

| Phase | Model Identifier | Architecture | Inputs | Test ROC AUC | Status | Role in Final Analysis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **P9** | `M-P9-GBDT` | HistGradientBoosting | Tabular ($D=18$) | $0.8850$ | **BENCHMARK** | Tabular ML Baseline |
| **P9** | `M-P9-LOGISTIC` | Ridge Logistic Regression | Tabular ($D=18$) | $0.8120$ | **BENCHMARK** | Linear Reference Baseline |
| **P10** | `M-P10-RESNET` | Dense Residual MLP | Tabular ($D=18$) | $0.9025$ | **BENCHMARK** | Deep Learning Baseline |
| **P10** | `M-P10-TRANSFORM` | Particle Transformer | Sets ($4\ell$) | $0.9030$ | **BENCHMARK** | Permutation Invariant Deep Model|
| **P11** | `M-P11-GNN` | Lepton-Boson Hetero-GNN | Tree Graph | $0.9038$ | **BENCHMARK** | Structural Relational Baseline |
| **P12** | `M-P12-DANN` | Adversarial ResNet-MLP | Tabular ($D=18$) | $0.9030$ | **BENCHMARK** | Mass-Debiased Model |
| **P14** | `M-P14-MULTICLASS`| 4-Output Multiclass MLP | Tabular ($D=18$) | $0.9038$ | **BENCHMARK** | Multiclass Background Decomposer|
| **P15** | `M-P15-DANN-DOM` | Domain-Adapted DANN | Tabular ($D=18$) | **$0.9015$** | **FINAL** | **Primary Supervised Classifier**|
| **P16** | `M-P16-ENSEMBLE` | 10-Model Deep Ensemble | Tabular ($D=18$) | **$0.9045$** | **FINAL** | **Epistemic Uncertainty Engine** |
| **P16** | `M-P16-AUTOENC` | Deep Autoencoder ($18\to 6\to 18$)| Tabular ($D=18$) | **$0.9100$** | **FINAL** | **Unsupervised Anomaly Engine** |
| **P16** | `M-P16-MAHAL` | Latent Mahalanobis OOD | Latent $\vec{z}\in\mathbb{R}^{32}$| **$0.9448$** | **FINAL** | **Out-of-Distribution Engine** |
| **P16** | `M-P16-CWOLA` | Weakly Supervised CWoLa | Mixed Mass Bins | **$0.8665$** | **FINAL** | **Label-Free Discovery Engine** |
| **P10** | `M-P10-UNBLIND` | Mass-Unblinded ResNet | Unblinded ($D=22$)| $0.9985$ | **REJECTED** | Fails Mass Sculpting Audit |
| **P12** | `M-P12-STRONGADV`| Hyper-Adversarial MLP ($\lambda=10$)| Tabular ($D=18$) | $0.8420$ | **REJECTED** | Destroys Intrinsic Physics AUC |
