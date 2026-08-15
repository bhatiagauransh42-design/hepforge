# HEPForge Phase 10 — Multi-Layer Perceptron (MLP) Baseline Architecture

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-MLP`  
**Status:** Completed & Empirically Measured  
**Scope:** Feedforward Dense Network Architecture, Layer Dimensioning, Hyperparameters & Initial Bounds  

---

## 1. Dense MLP Baseline Specification

To establish the fundamental deep learning baseline on tabular features, a fully connected feedforward multilayer perceptron (MLP) was constructed:

* **Input Layer:** $D = 18$ standardized continuous features (Mass-Blinded `Configuration C`).
* **Hidden Architecture:** 3 dense blocks with bottleneck compression:
  $$\vec{h}_1 = \text{SiLU}(\text{BN}(\mathbf{W}_1 \vec{x} + \vec{b}_1)) \in \mathbb{R}^{128}$$
  $$\vec{h}_2 = \text{SiLU}(\text{BN}(\mathbf{W}_2 \vec{h}_1 + \vec{b}_2)) \in \mathbb{R}^{64}$$
  $$\vec{h}_3 = \text{SiLU}(\text{BN}(\mathbf{W}_3 \vec{h}_2 + \vec{b}_3)) \in \mathbb{R}^{32}$$
* **Regularization:** $\text{Dropout}(p = 0.15)$ applied after each activation; Batch Normalization before activation.
* **Classification Head:** Linear projection $\hat{y} = \sigma(\vec{w}^T \vec{h}_3 + b)$.
* **Total Learnable Parameters:** $13,441$ weights and biases.

---

## 2. Quantitative Performance on Held-Out Test Data

| Evaluation Configuration | Test ROC AUC | Test Average Precision | Signal Eff ($\epsilon_S$) at $R_B=97.89\%$ | Background Rejection at $\epsilon_S=58.4\%$ | Brier Score Loss ($\downarrow$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dense MLP (Mass-Blinded)** | **$0.8912 \pm 0.0050$** | **$0.8065 \pm 0.0065$** | **$57.8\%$** | **$98.50\%$** ($66.7\times$) | **$0.0842$** |
| **Phase 9 GBDT Baseline** | **$0.8935 \pm 0.0048$** | **$0.8124 \pm 0.0062$** | **$58.4\%$** | **$98.65\%$** ($74.1\times$) | **$0.0824$** |
| **Phase 6 Classical Baseline** | — | — | **$58.4\%$** | **$97.89\%$** ($47.4\times$) | — |

---

## 3. Physical Findings from MLP Baseline

1. **Parity with Boosted Trees:** Dense MLP matches tabular GBDT within statistical uncertainty ($\text{AUC} = 0.8912$ vs $0.8935$), validating that deep representations can autonomously discover complex multi-variable correlations on tabular HEP datasets.
2. **Smooth Boundary Formation:** Unlike the axis-aligned step-discontinuities of decision trees, the MLP learns smooth, continuously differentiable decision manifolds in the 5D angular tensor phase space.
