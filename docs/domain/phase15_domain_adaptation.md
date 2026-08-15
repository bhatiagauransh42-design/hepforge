# HEPForge Phase 15 — Domain Adaptation Theory & Shared Latent Architecture

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-DOMADAPT`  
**Status:** Completed & Empirically Integrated  
**Scope:** Shared Latent Feature Extractor with Physics and Domain Classification Heads  

---

## 1. Domain Adaptation Architecture

```
                  +-----------------------------------+
                  |  Input Features X in R^18         |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |  Feature Extractor f_e (Theta_e)  |
                  +-----------------+-----------------+
                                    | (Latent z in R^32)
                   +----------------+----------------+
                   |                                 |
      +------------v------------+      +-------------v---------------+
      |  Physics Head f_p       |      |  Gradient Reversal (GRL)    |
      |  y_hat = P(Signal | z)  |      |  d/dz <- -lambda_dom * d/dz |
      +-------------------------+      +-------------+---------------+
                                                     |
                                       +-------------v---------------+
                                       |  Domain Head f_d (Theta_d)  |
                                       |  d_hat = P(Data | z)        |
                                       +-----------------------------+
```

---

## 2. Minimax Optimization Objective

$$\min_{\theta_e, \theta_p} \max_{\theta_d} \mathcal{L}_{\text{physics}}(f_p(f_e(X_{\text{MC}})), y_{\text{MC}}) - \lambda_{\text{domain}} \mathcal{L}_{\text{domain}}(f_d(f_e(X_{\text{all}})), y_{\text{domain}})$$

The Gradient Reversal Layer enforces that latent representations $\vec{z}$ contain zero domain-distinguishing information while retaining maximum signal/background separation.
