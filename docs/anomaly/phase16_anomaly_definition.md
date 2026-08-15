# HEPForge Phase 16 — Unsupervised Anomaly Detection Formalism

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-ANO-16-DEF`  
**Status:** Completed & Frozen  
**Scope:** Mathematical Formulation of Reconstruction Error $A(\vec{x})$  

---

## 1. Mathematical Formulation

An unsupervised autoencoder $f_{\text{AE}}: \mathbb{R}^{18} \to \mathbb{R}^{18}$ is parameterized as an encoder-decoder pair $f_{\text{AE}}(\vec{x}) = g_{\text{dec}}(h_{\text{enc}}(\vec{x}))$.

The event anomaly score $A(\vec{x})$ is defined as the Mean Squared Reconstruction Error:

$$A(\vec{x}) = \frac{1}{D} \|\vec{x} - f_{\text{AE}}(\vec{x})\|_2^2 = \frac{1}{D} \sum_{j=1}^{18} (x_j - \hat{x}_j)^2$$

![Autoencoder Reconstruction](file:///d:/hep%20forge/figures/phase16/fig06_autoencoder_reconstruction_loss_distributions.png)

---

## 2. Interpretation Rules

1. **High Reconstruction Error:** Indicates an event topology unrepresented in the background training manifold.
2. **Failure Analysis Guardrail:** High $A(\vec{x})$ is **never equated directly with new physics**; it triggers multi-observable validation to distinguish detector artifacts and pileup from physical resonance candidates.
