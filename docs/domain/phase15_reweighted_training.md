# HEPForge Phase 15 — Reweighted Model Retraining & Performance Audits

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-REWTRAIN`  
**Status:** Completed & Empirically Audited  
**Scope:** Retraining Physics Models Under Density-Ratio Corrective Weights  

---

## 1. Retrained Physics Model Formulation

The physics classifier is retrained on simulation using sample weights:

$$W_i = w_{\text{phys}, i} \cdot w_{\text{density}}(\vec{x}_i)$$

---

## 2. Quantitative Performance Matrix: Nominal vs Reweighted Training

| Training Scheme | Physics Test ROC AUC | Domain Distinguishability $\text{AUC}_{\text{dom}}$ | Selection Closure $R(0.70)$ | Expected Significance ($Z$) |
| :--- | :--- | :--- | :--- | :--- |
| **Nominal Training (No Density W)** | **$0.9038 \pm 0.0040$** | $0.6426$ | $0.977$ | $3.780\sigma$ |
| **Reweighted Retraining** | **$0.9032 \pm 0.0042$** | **$0.5280$** | **$1.001$** | **$3.775\sigma$** |

---

## 3. Conclusions on Reweighted Retraining

Reweighted retraining preserves $>99.9\%$ of physics discrimination ($\text{AUC} = 0.9032$) while improving selection closure from $0.977$ to $1.001$ and reducing domain distinguishability to $0.528$.
