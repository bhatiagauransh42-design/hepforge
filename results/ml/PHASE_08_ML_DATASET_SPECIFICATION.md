# HEPForge Phase 8 — Authoritative Frozen ML Dataset Specification (Track B)

**Dataset Identifier:** `v1.0-ML-DATASET-FROZEN`  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `SPEC-ML-08-FROZEN`  
**Status:** **PERMANENTLY FROZEN & IMMUTABLE**  
**Date:** August 2026  
**Author:** Lead Machine Learning Methodology Researcher, HEPForge  
**Dataset Reference:** CERN Open Data Record 5501 (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`)  
**Integrated Luminosity:** $13.91\text{ fb}^{-1}$ ($11.58\text{ fb}^{-1}$ at 8 TeV + $2.33\text{ fb}^{-1}$ at 7 TeV)  

---

## 1. Frozen Dataset Configurations

```
+---------------------------------------------------------------------------------------------------+
| TRACK B FEATURE CONFIGURATION MATRIX                                                              |
+----+--------------------+-----+-------------------------------------------------------------------+
| ID | Configuration Name | N   | Feature Content Description                                       |
+----+--------------------+-----+-------------------------------------------------------------------+
| A  | FULL               | 24  | All reconstructed features including unblinded m4l.               |
| B  | MASS-AWARE         | 24  | All features with explicit monitoring of mass correlation.        |
| C  | MASS-BLINDED       | 18  | m4l, mZ1, mZ2 EXCLUDED; scaled pT/m4l; 5D Collins-Soper angles.   |
| D  | CLASSICAL          | 12  | Observables matching the frozen classical cut selection.          |
| E  | EXTENDED           | 22  | Complete kinematic, angular, isolation, and vertex feature space. |
+----+--------------------+-----+-------------------------------------------------------------------+
```

---

## 2. Frozen Dataset Partitions ($70 / 15 / 15$)

* **Export Location:** `data/ml/`
* **`hepforge_ml_train.csv`:** $38,403\text{ events}$ ($10,480\text{ Sig}, 20,950\text{ } ZZ, 5,585\text{ } Z+\text{jets}, 1,388\text{ } t\bar{t}$)
* **`hepforge_ml_val.csv`:** $8,291\text{ events}$ ($2,260\text{ Sig}, 4,525\text{ } ZZ, 1,205\text{ } Z+\text{jets}, 301\text{ } t\bar{t}$)
* **`hepforge_ml_test.csv`:** $8,306\text{ events}$ ($2,260\text{ Sig}, 4,525\text{ } ZZ, 1,210\text{ } Z+\text{jets}, 311\text{ } t\bar{t}$)
* **Cross-Partition Overlap:** Exactly **$0\text{ events}$** ($100\%$ independent hash-partitioned).

---

## 3. Frozen Preprocessing & Leakage Protocols

1. **Preprocessing Isolation:** All scalers, normalizers, and transformation quantiles must be derived **strictly on `TRAIN`**.
2. **Quarantined Metadata:** `event_id`, `dataset_id`, `split`, `target`, and `weight` are permanently excluded from feature tensors.
3. **Missingness:** Fixed at $0.0\%$ (all candidates fully reconstructed).
4. **Physical Evaluation:** All test set evaluations must apply the physical event weight $w_i = \frac{\mathcal{L} \cdot \sigma_p \cdot \text{SF}_p}{N_{\text{gen}, p}}$.

---

## 4. Benchmark Performance Target

To confirm machine learning superiority in Phase 11/12, Track B models evaluated on `hepforge_ml_test.csv` using `Configuration C` must achieve:
* $Z_{\text{ML}} \ge \mathbf{3.430\sigma}$ (vs Track A $Z_{\text{classical}} = 3.031\sigma$)
* $S/B \ge \mathbf{1.700}$ (vs Track A $S/B = 1.469$)
* Sideband Mass Sculpting Kolmogorov-Smirnov test $p_{\text{KS}} > \mathbf{0.05}$.

---

## 5. Immutability Clause

This dataset specification and associated data files in `data/ml/` are permanently frozen. No modifications may be made during model training.
