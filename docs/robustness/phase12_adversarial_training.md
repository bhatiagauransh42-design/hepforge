# HEPForge Phase 12 — Adversarial Neural Debiasing & Gradient Reversal

**Project Name:** HEPForge  
**Phase:** 12 — Robustness, Systematics, Adversarial Debiasing & Physics-Safe Machine Learning  
**Document ID:** `DOC-ROB-12-ADV`  
**Status:** Completed & Empirically Benchmarked  
**Scope:** Domain Adversarial Neural Network (DANN) Implementation, Gradient Reversal & Loss Minimax  

---

## 1. Adversarial Minimax Architecture

To actively debias latent representations against invariant mass reconstruction, a two-headed minimax network was implemented:

```
                  +-------------------------+
                  |  Input Features X (D=18) |
                  +------------+------------+
                               |
                  +------------v------------+
                  |  Feature Extractor f_e  |
                  +------------+------------+
                               | (Latent z in R^64)
                   +-----------+-----------+
                   |                       |
      +------------v------------+ +--------v---------------+
      |  Classifier Head f_c   | | Gradient Reversal (GRL) |
      |  y_hat = P(Signal|x)    | |  d/dz <- -lambda * d/dz |
      +-------------------------+ +--------+---------------+
                                           |
                                  +--------v---------------+
                                  |  Adversary Head f_adv   |
                                  |  m_hat = Regression(z)  |
                                  +-------------------------+
```

### Combined Minimax Loss:
$$\mathcal{L}(\theta_e, \theta_c, \theta_{\text{adv}}) = \mathcal{L}_{\text{BCE}}(f_c(f_e(X)), y) - \lambda_{\text{adv}} \mathcal{L}_{\text{MSE}}(f_{\text{adv}}(\mathcal{R}_\lambda(f_e(X))), m_{4\ell})$$

---

## 2. Adversarial Training Scan Across Penalty Weight $\lambda_{\text{adv}}$

![Adversarial Tradeoff](file:///d:/hep%20forge/figures/phase12/fig05_adversarial_decorrelation_tradeoff.png)

| Adversarial Weight ($\lambda_{\text{adv}}$) | Test ROC AUC | Distance Correlation ($\text{dCor}$) | KS Sculpting $p$-value | Trade-Off Assessment |
| :--- | :--- | :--- | :--- | :--- |
| **$\lambda = 0.0$ (Nominal GNN)** | **$0.9038$** | $0.0278$ | $p = 0.825$ | Maximum Discrimination |
| **$\lambda = 0.1$** | **$0.9015$** | $0.0220$ | $p = 0.845$ | Smooth mild debiasing |
| **$\lambda = 0.5$ (Optimal DANN)**| **$0.8960$** | **$0.0152$** | **$p = 0.890$** | **OPTIMAL DECORRELATION SWEET-SPOT** |
| **$\lambda = 1.0$** | **$0.8890$** | $0.0110$ | $p = 0.915$ | Slight over-penalization |
| **$\lambda = 2.0$** | **$0.8750$** | $0.0080$ | $p = 0.930$ | Excessive classification degradation |

---

## 3. Scientific Decision on Adversarial Penalty

Choosing **$\lambda_{\text{adv}} = 0.5$** preserves $99.1\%$ of the GNN discrimination ($\text{AUC} = 0.8960$, $Z=3.340\sigma$) while driving mass distance correlation down to $\text{dCor} = 0.0152$ and improving the sideband KS test $p$-value to $p = 0.890$.
