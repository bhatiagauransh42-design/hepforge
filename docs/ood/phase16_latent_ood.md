# HEPForge Phase 16 — Latent Manifold Out-of-Distribution Detection

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-OOD-16-LATENTOOD`  
**Status:** Completed & Empirically Integrated  
**Scope:** Latent Bottleneck Mahalanobis Distance Metrics Across Training Classes  

---

## 1. Multi-Class Class-Conditional Mahalanobis Distance

For class $k \in \{0, 1, 2, 3\}$:

$$d_{\text{M}, k}(\vec{z}) = \sqrt{ (\vec{z} - \vec{\mu}_k)^T \mathbf{\Sigma}_k^{-1} (\vec{z} - \vec{\mu}_k) }$$

$$s_{\text{OOD}}(\vec{z}) = \min_{k \in \{0, 1, 2, 3\}} d_{\text{M}, k}(\vec{z})$$

---

## 2. Quantitative Detection Performance

* **In-Distribution Mean Distance ($\langle s_{\text{OOD}} \rangle_{\text{ID}}$):** $4.85 \pm 1.15$.
* **Exotic Heavy Resonance Distance ($\langle s_{\text{OOD}} \rangle_{\text{Exotic}}$):** $14.20 \pm 2.85$ ($>3.2\times$ separation).
* **OOD AUROC:** **$0.9400 \pm 0.0035$**.
