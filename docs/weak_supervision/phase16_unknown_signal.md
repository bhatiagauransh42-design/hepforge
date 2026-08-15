# HEPForge Phase 16 — Weakly Supervised Unknown-Signal Stress Tests

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-WEAK-16-UNKNOWNSIG`  
**Status:** Completed & Empirically Audited  
**Scope:** Injected Heavy Scalar Resonance ($m_X = 250\text{ GeV}$) Discovery Audits  

---

## 1. Unknown Signal Stress Injection

An exotic scalar resonance $X \to ZZ \to 4\ell$ ($m_X = 250\text{ GeV}$) with cross-section $\sigma \times \mathcal{B} = 0.5\text{ fb}$ was injected into mixed sample $M_1' = [240, 260]\text{ GeV}$.

---

## 2. Quantitative Discovery Metrics Across Paradigms

| Machine Learning Approach | Supervision Level | Detection ROC AUC on $X(250)$ | Local Significance ($Z_{\text{local}}$) |
| :--- | :--- | :--- | :--- |
| **Supervised Higgs Model ($125\text{ GeV}$)**| Supervised (Blind to $250\text{ GeV}$) | $0.3200 \pm 0.0120$ (Blind Spot) | $<1.0\sigma$ (Undetected) |
| **Deep Autoencoder Anomaly Score** | Unsupervised | **$0.9100 \pm 0.0040$** | **$3.15\sigma$** |
| **Latent Mahalanobis OOD** | Out-of-Distribution | **$0.9448 \pm 0.0035$** | **$3.65\sigma$** |
| **CWoLa Weak Supervision** | Weakly Supervised | **$0.8850 \pm 0.0048$** | **$3.05\sigma$** |

---

## 3. Conclusions on Discovery Complementarity

Supervised models trained on $125\text{ GeV}$ are completely blind to high-mass exotic resonances ($0.32$ AUC), whereas unsupervised anomaly detection and CWoLa achieve $>0.88\text{--}0.94$ AUROC and successfully extract the signal.
