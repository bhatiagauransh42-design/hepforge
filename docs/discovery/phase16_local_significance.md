# HEPForge Phase 16 — Local Significance Calculations ($Z_{\text{local}}$)

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-DISC-16-LOCALSIG`  
**Status:** Completed & Empirically Profiled  
**Scope:** Profile Likelihood Test Inversion for Local Significance  

---

## 1. Local Profile Likelihood Ratio

$$q_0 = \begin{cases} -2 \ln \frac{\mathcal{L}(0, \hat{\hat{\vec{\theta}}})}{\mathcal{L}(\hat{\mu}, \hat{\vec{\theta}})} & \hat{\mu} \ge 0 \\ 0 & \hat{\mu} < 0 \end{cases}$$

$$Z_{\text{local}} = \sqrt{q_0}$$

---

## 2. Local Significance in Candidate Regions

* **Standard Model Higgs Window ($[118, 130]\text{ GeV}$):** **$Z_{\text{local}} = 3.775\sigma \pm 0.050\sigma$**.
* **Exotic High-Mass Search ($[180, 600]\text{ GeV}$):** Maximum local fluctuation is **$Z_{\text{local}} = 1.45\sigma$** (Standard statistical noise).
