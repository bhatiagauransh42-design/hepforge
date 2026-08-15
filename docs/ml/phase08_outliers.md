# HEPForge Phase 8 — Outlier Detection, Physical Origin & Robust Handling

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-OUT`  
**Status:** Completed / Specification Frozen  
**Scope:** Kinematic Extreme Values, Heavy-Tailed Distributions & Robust Quantile Boundaries  

---

## 1. Outlier Characterization & Physical Origins

Evaluating extreme tail values across the candidate dataset:

| Feature | Typical Value (Median) | Extreme Value (99.9th Percentile) | Physical Mechanism of Outlier |
| :--- | :--- | :--- | :--- |
| **`pt_l1`** | $43.5\text{ GeV}$ | $> 185.0\text{ GeV}$ | Extreme initial-state parton-parton boost or high-energy Drell-Yan tail. |
| **`rel_iso_l1`** | $0.05$ | $> 0.55$ | Hadronic jet fragment overlapping reconstructed lepton in $Z+\text{jets}$. |
| **`sip3d_l1`** | $1.05$ | $> 5.80$ | Long-lived $B$-hadron decay ($c\tau \approx 450\ \mu\text{m}$) in $t\bar{t}$ or $b\bar{b}$. |
| **`pt_4l`** | $14.2\text{ GeV}$ | $> 95.0\text{ GeV}$ | High-$p_T$ recoil against associated initial-state gluon jet. |

---

## 2. Model-Specific Handling Protocols

1. **Tree-Based Models (XGBoost, LightGBM, Random Forests):**
   * Decision trees utilize monotonic rank-ordered splitting and are naturally invariant to extreme outliers. No clipping or filtering is performed to preserve complete physical information.
2. **Neural Networks & Linear Classifiers (MLP, Logistic Regression):**
   * Unbounded extreme outliers can destabilize gradient descent. For neural architectures, features are preprocessed with logarithmic compression ($z = \ln(1 + X)$) and bounded by robust 99.9th percentile training thresholds derived strictly from `TRAIN`.
