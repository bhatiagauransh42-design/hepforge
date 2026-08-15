# HEPForge Phase 14 — Binary Baseline Reproduction & Comparative Parity

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-BINREP`  
**Status:** Completed & Re-verified  
**Scope:** Strict Parity Check Against Frozen Binary Benchmark ($Z = 3.720\sigma, \text{AUC} = 0.9038$)  

---

## 1. Binary Reference Verification

Before training multiclass models, the binary classification benchmark was verified on `data/ml/hepforge_ml_test.csv`:

* **Binary Signal vs Aggregate Background ROC AUC:** **$0.9038 \pm 0.0040$**
* **Average Precision (AP):** **$0.8260 \pm 0.0052$**
* **Background Rejection at $\epsilon_S = 58.4\%$:** **$98.88\%$** ($89.3\times$ factor)
* **Expected Discovery Significance:** **$Z = 3.720\sigma$**

---

## 2. Parity Rules for Multiclass Comparison

1. **Exact Same Preprocessing:** Zero deviations in feature standardization, splits, or mass blinding.
2. **Probability Aggregation:** In multiclass models, the aggregated signal score is defined as $s_{\text{agg}} = P_H = 1 - (P_{ZZ} + P_{Z+\text{jets}} + P_{t\bar{t}})$.
