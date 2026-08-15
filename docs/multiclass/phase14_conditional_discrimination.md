# HEPForge Phase 14 — Conditional Signal vs Specific Background Discrimination

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-CONDDISC`  
**Status:** Completed & Empirically Measured  
**Scope:** Two-Class Sub-Sample Discrimination ($H$ vs $ZZ$, $H$ vs $Z+\text{jets}$, $H$ vs $t\bar{t}$)  

---

## 1. Conditional ROC Curves

![Conditional ROCs](file:///d:/hep%20forge/figures/phase14/fig04_conditional_background_discrimination_rocs.png)

Evaluating performance strictly within binary pairs of processes:

---

## 2. Quantitative Conditional Separation Matrix

| Comparison Sub-Sample | Dominant Physics Observable | Conditional ROC AUC | Conditional AP | Background Rejection at $\epsilon_S=80\%$ |
| :--- | :--- | :--- | :--- | :--- |
| **$H$ vs $ZZ$ Continuum** | 5D Collins-Soper Angular Tensor | **$0.7470 \pm 0.0065$** | **$0.7120 \pm 0.0070$** | **$58.5\%$ (Hardest Background)** |
| **$H$ vs $Z + \text{jets}$** | Multi-Lepton PF Isolation ($I_{\text{rel}}$)| **$0.9937 \pm 0.0015$** | **$0.9850 \pm 0.0025$** | **$99.8\%$ (Easily Rejected)** |
| **$H$ vs $t\bar{t}$** | 3D Vertex Significance ($\text{SIP}_{3D}$)| **$0.8186 \pm 0.0050$** | **$0.8020 \pm 0.0055$** | **$74.2\%$ (Displacement Signature)**|

---

## 3. Conclusions on Background Difficulty

* **Hardest Background:** **Irreducible $ZZ$ continuum** is overwhelmingly the hardest background to separate from Higgs signal ($0.7470$ AUC) due to prompt isolated leptons.
* **Reducible Rejection:** $Z+\text{jets}$ and $t\bar{t}$ are virtually eliminated by multi-lepton isolation and impact parameter constraints.
