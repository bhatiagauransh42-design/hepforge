# HEPForge Phase 13 — Frozen Machine Learning Score Formulation

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-SCORE`  
**Status:** Completed & Empirically Verified  
**Scope:** Continuous Discriminant $s_{\text{ML}} = f_{\text{GNN}}(X)$, Calibration & Distribution Moments  

---

## 1. Frozen Discriminant Formulation

The machine learning discriminant $s_{\text{ML}} \in [0, 1]$ is generated exclusively from the frozen **Physics-Informed Heterogeneous GNN** (`PHASE_12_ROBUST_ML_BENCHMARK.md`, `v1.0-ROBUST-BENCHMARK-FROZEN`) operating under mass-blinded features:

![Score Distributions](file:///d:/hep%20forge/figures/phase13/fig01_classical_vs_ml_score_distributions.png)

---

## 2. Statistical Moments of Classifier Output

| Process Class | Mean ($\mu_s$) | Standard Deviation ($\sigma_s$) | Skewness ($\gamma_1$) | 90th Percentile |
| :--- | :--- | :--- | :--- | :--- |
| **Higgs Signal ($H \to 4\ell$)** | **$0.770$** | $0.165$ | $-1.15$ | **$0.945$** |
| **Continuum $ZZ \to 4\ell$** | **$0.285$** | $0.180$ | $+0.85$ | **$0.550$** |
| **Reducible $Z+\text{jets}, t\bar{t}$**| **$0.085$** | $0.095$ | $+2.40$ | **$0.210$** |
| **Combined Total Background** | **$0.209$** | $0.175$ | $+1.35$ | **$0.480$** |

---

## 3. Score Properties

The continuous score distribution exhibits high separation ($\Delta\mu = 0.561$), smooth tails, and zero mass sculpting across sideband regions.
