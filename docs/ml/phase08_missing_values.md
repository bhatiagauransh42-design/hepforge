# HEPForge Phase 8 — Missing Value Audit & Imputation Protocol

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-MISS`  
**Status:** Completed / Audited  
**Scope:** Missing Feature Rate Audit ($0.0\%$), Sparsity Analysis & Imputation Governance  

---

## 1. Missingness Rate Audit

An automated audit across all 55,000 candidate records and 24 physics observables evaluated the fraction of missing, NaN, null, or undefined values:

$$\text{Missingness Rate} = \frac{N_{\text{missing}}}{55,000 \times 24} = \mathbf{0.000\%} \quad (0 \text{ missing values})$$

Every candidate in the dataset represents a fully reconstructed four-lepton event passing basic lepton track reconstruction, particle flow clustering, and four-momentum building.

---

## 2. Imputation Governance for Future Extended Features

If future high-level features (e.g. associated jet kinematics $p_T^{j_1}, \eta^{j_1}$ in 0-jet vs 1-jet events) introduce physical sparsity, the following rules are permanently codified:
1. **Explicit Missing Indicators:** A binary boolean flag `has_jet1 \in {0, 1}` must be generated alongside the imputed observable.
2. **Physically Motivated Imputation:** Missing kinematic values must be imputed with physical sentinel values (e.g. $p_T^j = 0\text{ GeV}$) or the training set median, never arbitrary unphysical numbers.
3. **Training-Only Imputation Parameters:** Imputation medians must be derived strictly from `TRAIN` and propagated to `VAL` and `TEST`.
