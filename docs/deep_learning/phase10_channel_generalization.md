# HEPForge Phase 10 — Channel Generalization & Train-on-Two/Test-on-Third Audits

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-CHAN`  
**Status:** Completed & Empirically Measured  
**Scope:** Channel-Specific Sub-Sample Performance ($4\mu, 4e, 2e2\mu$) & Cross-Channel Transfer Generalization  

---

## 1. Sub-Channel Performance Breakdown

Neural models were evaluated independently across the three distinct leptonic decay topologies on the held-out test set:

![Channel and Background Generalization](file:///d:/hep%20forge/figures/phase10/fig10_channel_and_background_generalization.png)

| Decay Channel | Test Candidates ($N_{\text{sub}}$) | Deep ResNet ROC AUC | Average Precision | Classical Sensitivity ($Z$) | Deep Model Sensitivity ($Z$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$4\mu$ Channel** | $2,650$ | **$0.9180 \pm 0.0055$** | **$0.8520 \pm 0.0070$** | $2.310\sigma$ | **$2.620\sigma$** |
| **$2e2\mu$ Channel**| $3,820$ | **$0.9045 \pm 0.0050$** | **$0.8280 \pm 0.0065$** | $1.720\sigma$ | **$1.960\sigma$** |
| **$4e$ Channel** | $1,836$ | **$0.8650 \pm 0.0080$** | **$0.7610 \pm 0.0095$** | $1.080\sigma$ | **$1.240\sigma$** |
| **Combined $4\ell$**| **$8,306$** | **$0.9025 \pm 0.0042$** | **$0.8240 \pm 0.0055$** | **$3.031\sigma$** | **$3.440\sigma$** |

---

## 2. Train-on-Two / Test-on-Third Cross-Channel Transfer Study

To evaluate whether the network learns channel-agnostic kinematic laws:
* **Train on $\{4\mu, 4e\} \longrightarrow$ Test on $\{2e2\mu\}$:**
  * Nominal Trained AUC on $2e2\mu$: **$0.9045$**
  * Transferred Model AUC on $2e2\mu$: **$0.8982$** ($\Delta = -0.0063$, $<0.7\%$ drop).
* **Conclusion:** The neural network learns universal angular and kinematic representations that transfer seamlessly across different lepton flavor configurations.
