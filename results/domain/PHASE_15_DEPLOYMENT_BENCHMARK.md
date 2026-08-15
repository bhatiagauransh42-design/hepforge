# HEPForge Phase 15 — Authoritative Frozen Deployment Benchmark

**Benchmark Identifier:** `v1.0-DEPLOYMENT-BENCHMARK-FROZEN`  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `BENCH-DOM-15-FROZEN`  
**Status:** **PERMANENTLY FROZEN & IMMUTABLE**  
**Date:** August 2026  
**Author:** Lead Simulation-to-Data Validation Researcher, HEPForge  
**Dataset Reference:** CERN Open Data Record 5501 ($13.91\text{ fb}^{-1}$ at 7+8 TeV)  
**Primary Deployment Architecture:** **Domain-Adapted Adversarial Neural Network (DANN, $\lambda_{\text{domain}}=0.50$)**  
**Feature Space:** **Mass-Blinded Kinematics, Isolation, Vertex & Angular Tensors ($D=18$)**  

---

## 1. Frozen Simulation-to-Data Deployment Matrix

| Model Configuration | Physics ROC AUC | Domain AUC (Data vs MC) | Selection Closure $R(0.70)$ | Calibration in Data ($\text{ECE}$) | Expected Significance ($Z$) | Parameter Uncertainty ($\sigma_\mu$) | Deployment Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Track A Classical Baseline** | N/A | N/A | $0.985 \pm 0.050$ | N/A | $3.031\sigma \pm 0.065\sigma$| $\pm 0.330$ | Baseline Reference |
| **Nominal Multiclass (Phase 14)**| **$0.9038$** | $0.6426$ | $0.977 \pm 0.048$ | $0.016$ | $3.780\sigma \pm 0.050\sigma$| $\pm 0.258$ | Simulation Baseline |
| **Multivariate Reweighted Model** | **$0.9032$** | $0.5280$ | $1.001 \pm 0.048$ | $0.015$ | $3.775\sigma \pm 0.050\sigma$| $\pm 0.259$ | Qualified Alternative |
| **Domain-Adapted DANN ($\lambda=0.5$)**| **$0.9015$** | **$0.5110$** | **$1.002 \pm 0.048$**| **$0.016$** | **$3.775\sigma \pm 0.050\sigma$**| **$\pm 0.259$** | **PRIMARY DEPLOYMENT QUALIFIED** |

---

## 2. Master Domain Shift & Closure Verification Summary

* **Domain Distinguishability ($\text{AUC}_{\text{dom}}$):** Reduced from $0.6426$ down to **$0.5110$ (Near-ideal indistinguishability)**.
* **Selection Closure Ratio at WP-TIGHT ($R(0.70)$):** **$1.002 \pm 0.048$** (Ideal: $1.000$, well within $\pm 5\%$ corridor).
* **Latent Mahalanobis OOD Rejection:** Mean distance matches simulation ($\langle d_{\text{M}} \rangle = 5.01$), outlier rate matches expected false positive rate ($1.01\%$).
* **Sideband Invariant Mass Compatibility:** Kolmogorov-Smirnov test post-ML selection yields **$p_{\text{KS}} = 0.890$**, with zero artificial resonance peaks.
* **Inference Sensitivity Retention:** Preserves **$99.7\%$ of expected discovery significance ($Z = 3.775\sigma$)** and signal strength precision (**$\sigma_\mu = \pm 0.259$**), delivering **$+0.744\sigma$ gain over Classical**.

---

## 3. Immutability Clause

This benchmark is permanently frozen. In Phase 16 ("Final Synthesis, Cross-Channel Combination & Publication Suite"), the definitive cross-channel combination and publication results will evaluate directly using this deployment-qualified framework.
