# HEPForge Phase 8 — ML Benchmark Protocol & Comparative Evaluation Framework

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-PROTO`  
**Status:** Completed / Benchmark Protocol Frozen  
**Scope:** Track A vs Track B Comparison Standards, Evaluation Metrics & Scientific Decision Rules  

---

## 1. Primary Benchmark Governance

To ensure a fair, scientifically rigorous comparison between classical cut-based selection (Track A) and machine-learning-assisted event selection (Track B):

1. **Exact Test Set Parity:**
   * All machine learning models developed in Phases 10–12 must be evaluated strictly on the **frozen held-out test dataset (`hepforge_ml_test.csv`, $N = 8,306$)** under identical luminosity ($13.91\text{ fb}^{-1}$) and physical event weighting.
2. **Immutable Reference Standard:**
   * The frozen classical benchmark (`results/statistics/PHASE_07_CLASSICAL_STATISTICAL_BENCHMARK.md`, `v1.0-STAT-FROZEN`) serves as the permanent control baseline ($Z_{\text{classical}} = 3.031\sigma, S/B = 1.469, \epsilon_S = 58.4\%$).

---

## 2. Mandatory Evaluation Metric Suite

| Evaluation Metric | Mathematical Definition | Role in Scientific Comparison | Pass Threshold for Track B |
| :--- | :--- | :--- | :--- |
| **ROC Area Under Curve** | $\text{AUC} = \int_0^1 \text{TPR}(\text{FPR}) \, d\text{FPR}$ | Global binary ranking capability | $\text{AUC} \ge 0.920$ (Config A) / $\ge 0.840$ (Config C) |
| **Signal Efficiency ($\epsilon_S$)** | $N_{S, \text{selected}} / N_{S, \text{total}}$ | Fraction of retained Higgs signal events | $\epsilon_S \ge 58.4\%$ (Equal or superior to Track A) |
| **Background Rejection ($R_B$)**| $1 / \epsilon_B = N_{B, \text{total}} / N_{B, \text{selected}}$| Rejection factor on total SM background | $R_B \ge 98.5\%$ ($> 65\times$ rejection) |
| **Signal Purity ($S/B$)** | Expected Signal / Expected Background in SR | Purity in core $118 < m_{4\ell} < 130\text{ GeV}$ | $S/B \ge 1.700$ ($> 15\%$ gain over Track A) |
| **Profile Significance ($Z_{\text{ML}}$)**| Profile Likelihood Discovery Significance | **Final scientific test statistic** | **$Z_{\text{ML}} \ge 3.430\sigma$ ($+0.40\sigma$ over Track A)** |
| **Sideband Mass Sculpting ($p_{\text{KS}}$)**| KS test on unblinded continuum sidebands | Audit of artificial peak generation | **$p_{\text{KS}} > 0.05$ (Zero mass sculpting)** |

---

## 3. Scientific Decision Rules

* **Superiority Rule:** Track B claims scientific superiority if and only if $Z_{\text{ML}} \ge 3.430\sigma$ with $p_{\text{KS}} > 0.05$ on the mass-blinded configuration (`Config C`).
* **Equivalence Rule:** If $Z_{\text{ML}} \approx 3.03\sigma$, Track A remains the preferred physics standard due to greater simplicity and interpretability.
* **Failure Rule:** Any model exhibiting sideband mass sculpting ($p_{\text{KS}} \le 0.05$) is immediately disqualified, regardless of apparent significance.
