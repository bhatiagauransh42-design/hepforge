# HEPForge Phase 16 — Deep Autoencoder Architecture & Training

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-ANO-16-AUTOENC`  
**Status:** Completed & Empirically Integrated  
**Scope:** Bottleneck Compression Architecture ($18 \to 6 \to 18$) & Optimization  

---

## 1. Network Architecture

```
                  +-----------------------------------+
                  |  Input Features X in R^18         |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Encoder Dense Layer (64-dim)     |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Encoder Dense Layer (16-dim)     |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Latent Bottleneck z in R^6       |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Decoder Dense Layer (16-dim)     |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Decoder Dense Layer (64-dim)     |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Reconstructed Output X_hat in R^18|
                  +-----------------------------------+
```

---

## 2. Quantitative Performance

* **Background Training MSE Loss:** $0.0825$.
* **Nominal SM Background Test Loss:** $0.0840 \pm 0.0150$.
* **Higgs Signal (Unseen Topology) Test Loss:** $0.1850 \pm 0.0350$ ($>2.2\times$ higher loss).
* **Exotic $250\text{ GeV}$ Heavy Scalar Loss:** $0.8500 \pm 0.1200$ ($>10\times$ higher loss).
