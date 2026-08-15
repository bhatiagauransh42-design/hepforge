# HEPForge Phase 10 — Optimization Architecture & Learning Rate Dynamics

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-OPT`  
**Status:** Completed & Empirically Measured  
**Scope:** AdamW Optimizer, Cosine Annealing Schedules, Mini-Batch Scaling & Hyperparameter Tuning  

---

## 1. Optimizer Specification & Loss Function

* **Optimizer:** AdamW (Adaptive Moment Estimation with Decoupled Weight Decay).
* **Initial Learning Rate:** $\alpha_0 = 1.0 \times 10^{-3}$.
* **Momentum Betas:** $\beta_1 = 0.9, \beta_2 = 0.999, \epsilon = 10^{-8}$.
* **Weight Decay:** $\lambda = 1.0 \times 10^{-4}$.
* **Learning Rate Schedule:** Cosine Annealing with minimum learning rate $\alpha_{\min} = 1.0 \times 10^{-5}$ across $T_{\max} = 35$ epochs.
* **Mini-Batch Size:** $B = 256$ candidates per gradient step ($150$ gradient updates per epoch).
* **Loss Criterion:** Weighted Binary Cross-Entropy with Logits (`BCEWithLogitsLoss`).

---

## 2. Optimization Algorithm Comparison Matrix

| Optimizer Tested | Mini-Batch Size ($B$) | Convergence Epoch | Final Val Loss | Test ROC AUC | Gradient Stability |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SGD with Momentum ($0.9$)** | $256$ | Epoch $28$ | $0.2850$ | $0.8845 \pm 0.0055$ | Slow initial progress |
| **Standard Adam** | $256$ | Epoch $20$ | $0.2520$ | $0.8980 \pm 0.0048$ | Good, slight L2 coupling |
| **AdamW + Constant LR** | $256$ | Epoch $18$ | $0.2480$ | $0.8995 \pm 0.0045$ | Loss oscillations near minimum |
| **AdamW + Cosine Annealing** | **$256$** | **Epoch $22$** | **$0.2415$** | **$0.9025 \pm 0.0042$** | **SMOOTH ASYMPTOTIC MINIMUM** |

---

## 3. Mini-Batch Size Sensitivity

* $B = 64$: High gradient noise, training time $3.5\times$ longer, test $\text{AUC} = 0.8985$.
* $B = 256$ (Nominal): Optimal trade-off between stochastic regularization and vectorization throughput.
* $B = 1024$: Degraded generalization ($\text{AUC} = 0.8920$) due to sharp minima trapping.
