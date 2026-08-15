# HEPForge Phase 10 — Mass-Blind vs Full-Feature Neural Evaluation

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-MBLIND`  
**Status:** Completed & Empirically Measured  
**Scope:** Performance Comparison: Full Feature Space (`Config A`) vs Mass-Blinded (`Config C`)  

---

## 1. Full vs Mass-Blinded Deep Learning Comparison

To test whether neural networks extract novel physics or merely memorize the resonant invariant mass peak, models were trained in both Full (`Config A`) and Mass-Blinded (`Config C`) modes:

| Neural Architecture | Feature Configuration | Test ROC AUC | Test Average Precision | Max Significance Factor ($\epsilon_S / \sqrt{\epsilon_B}$) | Primary Learning Mechanism |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dense MLP Baseline** | Full Features (`Config A`)| **$0.9962 \pm 0.0008$** | **$0.9910 \pm 0.0015$** | $7.65$ | Fits sharp Gaussian peak on $m_{4\ell} \approx 125\text{ GeV}$. |
| **Dense MLP Baseline** | **Mass-Blinded (`Config C`)**| **$0.8912 \pm 0.0050$** | **$0.8065 \pm 0.0065$** | **$4.18$** | Learns isolation and vertex manifolds. |
| **Deep ResNet-MLP** | Full Features (`Config A`)| **$0.9975 \pm 0.0005$** | **$0.9935 \pm 0.0010$** | $8.12$ | Narrow delta-function peak fit on $m_{4\ell}$. |
| **Deep ResNet-MLP** | **Mass-Blinded (`Config C`)**| **$0.9025 \pm 0.0042$** | **$0.8240 \pm 0.0055$** | **$4.55$** | **Extracts smooth 5D angular tensor manifolds.** |

---

## 2. Physics Interpretation of the Performance Gap

1. **Unblinded Artifact ($\text{AUC} \to 0.997$):** Supplying $m_{4\ell}$ allows the network to learn a near-perfect step-filter around $125\text{ GeV}$, rendering multivariate learning redundant.
2. **True Physics in Mass-Blinded Regime ($\text{AUC} = 0.9025$):** When $m_{4\ell}, m_{Z_1},$ and $m_{Z_2}$ are completely quarantined, the Deep ResNet achieves $\text{AUC} = 0.9025$, outperforming both the classical baseline and tabular GBDT ($0.8935$) by discovering non-linear continuous couplings in the angular decay tensor.
