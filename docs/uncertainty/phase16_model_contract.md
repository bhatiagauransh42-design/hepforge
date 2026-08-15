# HEPForge Phase 16 — Uncertainty & Discovery Model Contract

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-UNCERT-16-CONTRACT`  
**Status:** Completed & Frozen  
**Scope:** Operational Definitions of Aleatoric, Epistemic, Distributional & Systematic Uncertainty  

---

## 1. Formal Uncertainty Taxonomy

```
+---------------------------------------------------------------------------------------------------+
| 4-TIER OPERATIONAL UNCERTAINTY TAXONOMY IN HEPFORGE                                               |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| #  | Uncertainty Tier      | Physical Origin             | Operational Metric | Mitigation Method |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| 1  | Aleatoric Uncertainty | Quantum measurement noise   | Bernoulli Var p(1-p| Calibrated Softmax|
| 2  | Epistemic Uncertainty | Model parameter ignorance   | Ensemble Var(p)    | 10-Model Ensembles|
| 3  | Distributional Uncert | Out-of-Distribution shift   | Latent Mahalanobis | OOD Energy Scores |
| 4  | Systematic Uncertainty| Detector calibration drifts | Profile Likelihood | Nuisance Profiling|
+----+-----------------------+-----------------------------+--------------------+-------------------+
```

---

## 2. Frozen Reference Model

The baseline supervised classifier is permanently frozen to the **Phase 15 Domain-Adapted DANN Multiclass Neural Network ($\lambda=0.50$, $D=18$, $T=1.12$)** without parameter retraining during discovery audits.
