# HEPForge Phase 10 — Particle Attention Network Architecture

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-ATTN`  
**Status:** Completed & Empirically Measured  
**Scope:** Self-Attention Mechanisms, Pairwise Lepton Affinity & Transformer Layer Diagnostics  

---

## 1. Particle Attention Mechanism Specification

A Multi-Head Self-Attention (MHSA) module was implemented to dynamically compute pairwise attention weights between the 4 reconstructed leptons:

$$\mathbf{A} = \text{softmax}\left( \frac{\mathbf{Q} \mathbf{K}^T}{\sqrt{d_k}} \right) \in \mathbb{R}^{4 \times 4}$$

![Particle Attention Matrix](file:///d:/hep%20forge/figures/phase10/fig07_attention_weight_matrices.png)

---

## 2. Quantitative Attention Model Benchmarks

| Metric | Particle Attention Network | Deep ResNet-MLP | Flat Dense MLP | Tabular GBDT |
| :--- | :--- | :--- | :--- | :--- |
| **Test ROC AUC** | **$0.9010 \pm 0.0044$** | **$0.9025 \pm 0.0042$** | $0.8912 \pm 0.0050$ | $0.8935 \pm 0.0048$ |
| **Average Precision (AP)** | **$0.8215 \pm 0.0056$** | **$0.8240 \pm 0.0055$** | $0.8065 \pm 0.0065$ | $0.8124 \pm 0.0062$ |
| **Parameter Count** | $34,177$ | $28,545$ | $13,441$ | — |
| **Inference Latency ($\mu\text{s/ev}$)**| $12.1\ \mu\text{s}$ | **$5.8\ \mu\text{s}$** | $4.2\ \mu\text{s}$ | $8.5\ \mu\text{s}$ |

---

## 3. Attention Weight Interpretation Caution

1. **Physical Pairing Rediscovery:** The self-attention matrix strongly weights intra-pair leptons $(\ell_1, \ell_2)$ and $(\ell_3, \ell_4)$ with weights $A_{12} \approx 0.30, A_{34} \approx 0.32$, autonomously rediscovering intermediate $Z$ decay pairings.
2. **Attribution Limit:** As established in ML literature, attention weights reflect contextual routing rather than pure causal feature importance; causal attribution must be validated via Integrated Gradients.
