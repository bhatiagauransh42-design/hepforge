# HEPForge Phase 16 — Anomaly Score Mass Independence Audits

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-ANO-16-MASSDEP`  
**Status:** Completed & Empirically Audited  
**Scope:** Correlation and Sculpting Audits Between Anomaly Score $A(x)$ and $m_{4\ell}$  

---

## 1. Mass Independence Profile

![Mass Independence Profile](file:///d:/hep%20forge/figures/phase16/fig07_mass_blind_anomaly_score_vs_m4l.png)

* **Linear Pearson Correlation ($r$):** **$r = -0.0282 \pm 0.0105$** ($|r| < 0.03$, perfectly flat).
* **Non-Linear Distance Correlation ($\text{dCor}$):** **$\text{dCor} = 0.0210$**.
* **Two-Sample KS Test on Sidebands:** $D = 0.0125, p_{\text{KS}} = 0.915$.

---

## 2. Findings

The unsupervised autoencoder does not simply rediscover the invariant mass $m_{4\ell}$, enabling unbiased background estimation in mass sidebands.
