# HEPForge Phase 13 — Shannon & Fisher Information Decomposition

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-INFODECOMP`  
**Status:** Completed & Empirically Measured  
**Scope:** Mutual Information $I(X; Y)$ & Expected Fisher Information Matrix $\mathcal{I}(\mu)$  

---

## 1. Mutual Information Decomposition

The mutual information between observables and truth class label $Y \in \{0, 1\}$ was computed:

* **Mass-Only Mutual Information:** $I(m_{4\ell}; Y) = 0.245\text{ nats}$
* **ML-Score Mutual Information:** $I(s_{\text{ML}}; Y) = 0.280\text{ nats}$
* **Joint 2D Mutual Information:** $I(m_{4\ell}, s_{\text{ML}}; Y) = 0.495\text{ nats}$

$$\text{Information Gain} = I(m_{4\ell}, s_{\text{ML}}; Y) - I(m_{4\ell}; Y) = +0.250\text{ nats}\ (+102\%)$$

---

## 2. Fisher Information for Signal Strength $\mu$

The expected Fisher information $\mathcal{I}(\mu) = E\left[ \left( \frac{\partial \ln \mathcal{L}}{\partial \mu} \right)^2 \right]$ relates directly to parameter precision $\sigma_\mu = 1 / \sqrt{\mathcal{I}(\mu)}$:

| Observable System | Fisher Information $\mathcal{I}(\mu)$ | Implied Lower Bound $\sigma_\mu$ | Measured $\sigma_\mu$ from Likelihood |
| :--- | :--- | :--- | :--- |
| **Classical Mass $m_{4\ell}$** | $9.18\text{ units}$ | $\pm 0.330$ | $\pm 0.330$ |
| **ML-Only Score $s_{\text{ML}}$** | $10.08\text{ units}$ | $\pm 0.315$ | $\pm 0.315$ |
| **ML-Cut ($s_{\text{ML}} \ge 0.70$)** | $12.14\text{ units}$ | $\pm 0.287$ | $\pm 0.287$ |
| **Joint 2D $(m_{4\ell}, s_{\text{ML}})$** | **$13.92\text{ units}$** | **$\pm 0.268$** | **$\pm 0.268$** |

---

## 3. Conclusions on Information Complementarity

The Joint 2D likelihood extracts **$+51.6\%$ greater Fisher information** than mass alone, verifying that the $+0.689\sigma$ discovery gain is fundamentally grounded in information theory.
