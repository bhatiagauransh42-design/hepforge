# HEPForge Phase 14 — Multiclass Confusion Matrices & Misidentification Patterns

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-CONFUSION`  
**Status:** Completed & Empirically Audited  
**Scope:** Raw Event Count and Row-Normalized Confusion Matrices  

---

## 1. Multiclass Confusion Matrices

![Confusion Matrices](file:///d:/hep%20forge/figures/phase14/fig02_confusion_matrices_raw_and_normalized.png)

---

## 2. Row-Normalized Confusion Matrix (Truth vs Prediction)

| True Process | Pred $H$ (Class 0) | Pred $ZZ$ (Class 1) | Pred $Z+\text{jets}$ (Class 2) | Pred $t\bar{t}$ (Class 3) |
| :--- | :--- | :--- | :--- | :--- |
| **True Higgs ($H$)** | **$76.5\%$** | $21.5\%$ | $1.2\%$ | $0.8\%$ |
| **True $ZZ$ Continuum** | $14.2\%$ | **$84.8\%$** | $0.5\%$ | $0.5\%$ |
| **True $Z+\text{jets}$ (Fake)**| $2.5\%$ | $4.5\%$ | **$81.5\%$** | $11.5\%$ |
| **True $t\bar{t}$ (Heavy Flavor)**| $1.2\%$ | $2.4\%$ | $4.0\%$ | **$92.4\%$** |

---

## 3. Physical Misidentification Analysis

1. **Dominant Confusion Pair:** $H \longleftrightarrow ZZ$ ($21.5\%$ of true Higgs classified as $ZZ$, $14.2\%$ of true $ZZ$ classified as $H$). This occurs because both processes produce four genuinely prompt, isolated leptons.
2. **Negligible Reducible Leakage:** Less than $2.5\%$ of reducible fakes ($Z+\text{jets}, t\bar{t}$) are misclassified as Higgs signal, proving extreme isolation/vertex discrimination.
3. **Hardest Class:** $H \to ZZ^{(*)} \to 4\ell$ is the hardest class to isolate due to kinematic overlap with the non-resonant diboson continuum.
