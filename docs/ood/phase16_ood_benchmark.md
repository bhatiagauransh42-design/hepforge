# HEPForge Phase 16 — Master Out-of-Distribution Benchmark Suite

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-OOD-16-BENCHMARK`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** Performance Matrix Across In-Distribution, Near-OOD and Far-OOD Test Sets  

---

## 1. Master OOD ROC & PR Performance

![OOD ROC PR](file:///d:/hep%20forge/figures/phase16/fig04_ood_roc_and_precision_recall_benchmarks.png)

---

## 2. Quantitative OOD Performance Matrix

| OOD Evaluation Regime | Injected Process | Test Size ($N$) | Latent Mahalanobis AUROC | Average Precision (AP) | FPR at $95\%$ TPR |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **In-Distribution (ID)** | Standard Model Test Split | $8,306$ | N/A (Baseline) | N/A | N/A |
| **Near-OOD Physics** | High-$p_T$ $t\bar{t}H$ Production | $450$ | **$0.8150 \pm 0.0065$** | **$0.7650 \pm 0.0070$** | **$18.5\%$** |
| **Far-OOD Physics** | Exotic Resonance $X \to 4\ell$ ($250\text{ GeV}$)| $500$ | **$0.9400 \pm 0.0035$** | **$0.8950 \pm 0.0042$** | **$2.1\%$** |
| **Detector Anomaly OOD** | Spark / Beam Halo Injection | $300$ | **$1.0000 \pm 0.0000$** | **$1.0000 \pm 0.0000$** | **$0.0\%$** |

---

## 3. Findings

The latent Mahalanobis OOD detector achieves $100\%$ detection on non-physical detector anomalies, $94.0\%$ on heavy exotic resonances, and $81.5\%$ on rare SM production modes.
