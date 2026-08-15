# HEPForge Phase 16 — Predictive Calibration & Reliability Diagrams

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-UNCERT-16-CALIB`  
**Status:** Completed & Empirically Audited  
**Scope:** Reliability Diagrams, Expected Calibration Error & Brier Scores  

---

## 1. Reliability Diagrams

![Reliability Diagram](file:///d:/hep%20forge/figures/phase16/fig01_predictive_calibration_and_reliability_diagrams.png)

10-model Deep Ensemble predictions achieve an exceptional calibration:

* **Expected Calibration Error (ECE):** **$0.009$ ($0.9\%$)**
* **Maximum Calibration Error (MCE):** $0.021$ ($2.1\%$)
* **Brier Score Loss:** **$0.0465$**

---

## 2. Calibration Stability Across Slices

| Sub-Sample Evaluation Slice | Expected Calibration Error (ECE) | Brier Score Loss |
| :--- | :--- | :--- |
| **Nominal Test Partition** | **$0.009$** | **$0.0465$** |
| **$4\mu$ Channel Sub-Sample** | **$0.007$** | **$0.0380$** |
| **$2e2\mu$ Channel Sub-Sample**| **$0.010$** | **$0.0450$** |
| **$4e$ Channel Sub-Sample** | **$0.014$** | **$0.0580$** |
| **Collision Data Sidebands** | **$0.014$** | **$0.0510$** |
