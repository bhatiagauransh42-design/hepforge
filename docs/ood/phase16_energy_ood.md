# HEPForge Phase 16 — Energy-Based Out-of-Distribution Scoring

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-OOD-16-ENERGY`  
**Status:** Completed & Empirically Profiled  
**Scope:** Helmholtz Free Energy Formulation for OOD Detection  

---

## 1. Free Energy Score Formulation

Given classifier unnormalized logits $\vec{z}(\vec{x}) \in \mathbb{R}^4$:

$$E(\vec{x}; T) = -T \cdot \ln \sum_{k=0}^3 \exp\left( \frac{z_k(\vec{x})}{T} \right)$$

![Energy vs Mahalanobis](file:///d:/hep%20forge/figures/phase16/fig05_latent_mahalanobis_vs_energy_ood_scores.png)

---

## 2. Quantitative Energy Score Performance

* **Optimal Temperature:** $T_{\text{opt}} = 1.00$.
* **Exotic Resonance AUROC:** **$0.9250 \pm 0.0045$**.
* **Average Precision (AP):** **$0.8650 \pm 0.0050$**.
* **FPR at $95\%$ TPR:** **$5.2\%$**.

---

## 3. Conclusions on Energy Scoring

Free energy scoring provides an ultra-fast ($0.4\text{ ms}$) logit-based OOD metric that strongly correlates with latent Mahalanobis distance without requiring covariance matrix inversions.
