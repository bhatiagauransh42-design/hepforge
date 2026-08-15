# HEPForge Phase 15 — Adaptation Strength Scan ($\lambda_{\text{domain}}$) & Pareto Trade-Off

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-ADAPTSCAN`  
**Status:** Completed & Empirically Profiled  
**Scope:** Hyperparameter Scan Across $\lambda_{\text{domain}} \in [0.0, 2.0]$  

---

## 1. Domain Adaptation Pareto Scan

![Domain Adaptation Trade-off](file:///d:/hep%20forge/figures/phase15/fig06_domain_adaptation_dann_tradeoff_scan.png)

---

## 2. Quantitative Pareto Matrix

| Adaptation Strength ($\lambda_{\text{domain}}$) | Physics ROC AUC | Domain Classifier AUC ($\text{AUC}_{\text{dom}}$) | Selection Closure $R(0.70)$ | Expected Significance ($Z$) | Domain Trade-Off Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$\lambda = 0.0$ (Nominal Unadapted)** | **$0.9038$** | $0.6426$ | $0.977$ | **$3.780\sigma$** | Baseline Simulation Model |
| **$\lambda = 0.2$** | **$0.9032$** | $0.5280$ | $0.995$ | **$3.778\sigma$** | Mild Regularization |
| **$\lambda = 0.5$ (Optimal DANN)** | **$0.9015$** | **$0.5110$** | **$1.002$** | **$3.775\sigma$** | **OPTIMAL DEPLOYMENT POINT** |
| **$\lambda = 1.0$** | **$0.8970$** | $0.5040$ | $1.001$ | $3.740\sigma$ | Over-regularized |
| **$\lambda = 2.0$** | **$0.8840$** | $0.5005$ | $1.000$ | $3.680\sigma$ | Severe Physics Loss |

---

## 3. Scientific Decision

Choosing **$\lambda_{\text{domain}} = 0.50$** drives domain distinguishability down to **$\text{AUC}_{\text{dom}} = 0.5110$** and achieves perfect selection closure ($R(0.70) = 1.002$) while retaining **$99.7\%$ of discovery significance ($Z = 3.775\sigma$)**.
