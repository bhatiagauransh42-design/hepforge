# HEPForge Phase 10 — Experimental Contract & Deep Learning Governance

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-CONT`  
**Status:** Completed & Frozen  
**Scope:** Strict Protocol Boundaries, Dataset Freezes, Mass-Blinding Guarantees & Evaluation Parity  

---

## 1. Experimental Invariants & Dataset Freezes

To ensure strict scientific validity and prevent methodological leakage or uncalibrated hyperparameter overfitting, all Phase 10 neural network investigations operate under immutable constraints:

```
+---------------------------------------------------------------------------------------------------+
| PHASE 10 DEEP LEARNING EXPERIMENTAL INVARIANTS                                                    |
+----+----------------------------------+-----------------------------------------------------------+
| 1  | Training Dataset Partition       | data/ml/hepforge_ml_train.csv (N = 38,403 candidates)     |
| 2  | Validation Dataset Partition     | data/ml/hepforge_ml_val.csv (N = 8,291 candidates)        |
| 3  | Held-Out Test Dataset Partition  | data/ml/hepforge_ml_test.csv (N = 8,306 candidates)       |
| 4  | Primary Feature Space            | Configuration C (MASS-BLINDED, D = 18 features)           |
| 5  | Quarantined Variables            | m_4l, m_z1, m_z2 (Completely excluded from training/eval) |
| 6  | Normalization Scheme             | Physical Monte Carlo event weights (13.91 fb^-1)          |
| 7  | Standardization                  | StandardScaler parameters (mean, std) fitted on TRAIN    |
| 8  | Baseline Reference Standard      | Phase 9 Frozen GBDT (Z = 3.320σ, AUC = 0.8935)            |
| 9  | Classical Reference Standard     | Phase 6/7 Frozen Cut Benchmark (Z = 3.031σ, S/B = 1.469)  |
+----+----------------------------------+-----------------------------------------------------------+
```

---

## 2. Mass Blinding & Sideband Invariance Mandate

1. **Zero Mass Encoding:** No neural architecture in Track B is permitted access to reconstructed invariant masses ($m_{4\ell}, m_{Z_1}, m_{Z_2}$) or exact mass proxies.
2. **Mass Sculpting Gate:** Any candidate network whose tight score threshold produces a sideband Kolmogorov-Smirnov test $p$-value $p_{\text{KS}} \le 0.05$ on continuum background is disqualified immediately.
3. **Single-Touch Test Policy:** Held-out test evaluation is performed exactly once per candidate architecture after hyperparameter tuning and early stopping on `VAL` are frozen.
