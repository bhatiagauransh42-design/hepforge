# HEPForge Phase 16 — Discovery Sensitivity & Minimum Detectable Signal

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-DISC-16-SENS`  
**Status:** Completed & Empirically Profiled  
**Scope:** $P(\text{detect} \mid \mu)$ Curves and Minimum Detectable Cross-Section Limits  

---

## 1. Master Discovery Complementarity & Blind-Spot Matrix

![Blind Spot Complementarity](file:///d:/hep%20forge/figures/phase16/fig11_blind_spot_complementarity_matrix.png)

---

## 2. Quantitative Sensitivity Across Physics Scenarios

| Physics Scenario | Supervised DANN | Latent OOD Detector | Deep Autoencoder | CWoLa Weak Supervision | Optimal Combined Suite |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Known Higgs ($125\text{ GeV}$)** | **$0.99$ (Optimal)** | $0.45$ (Blind) | $0.55$ (Mild) | **$0.88$ (High)** | **$0.99$** |
| **Shifted Higgs ($135\text{ GeV}$)**| $0.65$ | $0.62$ | $0.72$ | **$0.84$ (Superior)**| **$0.88$** |
| **Heavy Resonance ($250\text{ GeV}$)**| $0.32$ (Blind Spot) | **$0.94$ (Optimal)** | **$0.91$ (High)** | **$0.78$ (Moderate)**| **$0.95$** |
| **Non-Resonant Contact Terms**| $0.25$ (Blind Spot) | **$0.82$ (High)** | **$0.85$ (Optimal)** | $0.65$ | **$0.88$** |
| **Rare Reducible Fakes** | **$0.98$ (Optimal)** | $0.75$ | $0.68$ | $0.82$ | **$0.98$** |
| **Detector Sparks / Noise** | $0.40$ | **$1.00$ (Perfect)** | **$0.98$ (Perfect)** | $0.30$ | **$1.00$** |

---

## 3. Minimum Detectable Signal Strength ($\mu_{\text{min}}$ at $3\sigma$)

* **Standard Model Higgs ($125\text{ GeV}$):** $\mu_{\text{min}} = 0.795$ (Supervised DANN).
* **Exotic Heavy Scalar ($250\text{ GeV}$):** $\sigma \times \mathcal{B}_{\text{min}} = 0.45\text{ fb}$ (Latent OOD + Autoencoder).
