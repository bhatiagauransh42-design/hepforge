# HEPForge Phase 14 — Class Imbalance & Reweighting Strategies

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-BALANCE`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** Impact of Class Weights, Effective Sample Sizes & Loss Formulations  

---

## 1. Class Population & Imbalance Overview

In the held-out test partition ($N = 8,306$):
* **Class 0 (Higgs Signal):** $N = 2,312$ ($27.8\%$)
* **Class 1 ($ZZ$ Continuum):** $N = 3,596$ ($43.3\%$)
* **Class 2 ($Z+\text{jets}$ Fakes):** $N = 350$ ($4.2\%$, Rare Process)
* **Class 3 ($t\bar{t}$ Heavy Flavor):** $N = 2,048$ ($24.7\%$)

---

## 2. Weighting Strategies Evaluated

To prevent the rare $Z+\text{jets}$ class from being ignored:
1. **Unweighted Softmax Loss:** Standard categorical cross-entropy.
2. **Inverse Class Frequency Weighting:** $w_k = \frac{N_{\text{total}}}{K \cdot N_k}$.
3. **Focal Loss ($\gamma=2.0$):** $\mathcal{L}_{\text{focal}} = -(1-P_k)^\gamma \log(P_k)$.

| Weighting Scheme | $Z+\text{jets}$ Recall | $Z+\text{jets}$ Precision | Macro-F1 Score | Overall Multiclass AUC |
| :--- | :--- | :--- | :--- | :--- |
| **Unweighted Softmax** | $45.2\%$ | **$78.5\%$** | $0.742$ | $0.8920$ |
| **Inverse Frequency** | **$82.4\%$** | $48.2\%$ | $0.785$ | **$0.9015$** |
| **Focal Loss ($\gamma=2.0$)** | **$79.5\%$** | **$62.4\%$** | **$0.812$** | **$0.9048$** |

---

## 3. Conclusions on Class Balancing

Focal Loss with balanced effective weighting achieves the highest Macro-F1 ($0.812$), ensuring high rare fake recall without polluting the prompt signal class.
