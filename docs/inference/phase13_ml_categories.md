# HEPForge Phase 13 — ML-Categorized Mass Likelihood Analysis

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-MLCATS`  
**Status:** Completed & Empirically Evaluated  
**Scope:** 3-Category Simultaneous Mass Fit (Low, Medium, High Score Bins)  

---

## 1. Category Definitions and Formulation

Instead of discarding events below a hard cut, the candidate sample is partitioned into three orthogonal categories based on $s_{\text{ML}}$:

![ML Categories Mass Spectra](file:///d:/hep%20forge/figures/phase13/fig02_ml_categories_mass_spectra.png)

1. **Category 1 (Low Score, $s_{\text{ML}} < 0.40$):** High background continuum, constrains background normalizations.
2. **Category 2 (Medium Score, $0.40 \le s_{\text{ML}} < 0.70$):** Moderate purity, contributes diffuse signal sensitivity.
3. **Category 3 (High Score, $s_{\text{ML}} \ge 0.70$):** Ultra-pure signal peak ($S/B = 2.765$).

### Combined Categorized Likelihood:
$$\mathcal{L}_{\text{Cats}}(\mu, \vec{\theta}) = \prod_{c \in \{\text{Low}, \text{Med}, \text{High}\}} \mathcal{L}_c(m_{4\ell}; \mu, \vec{\theta})$$

---

## 2. Quantitative Category Yields and Expected Significance

| Category Name | Score Range | Signal Yield ($S$) | Background Yield ($B$) | Category $S/B$ | Standalone $Z$ | Combined Simultaneous $Z$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Category 1 (Low)** | $[0.00, 0.40)$ | $1.20$ | $4.85$ | $0.247$ | $0.52\sigma$ | — |
| **Category 2 (Med)** | $[0.40, 0.70)$ | $2.45$ | $1.98$ | $1.237$ | $1.65\sigma$ | — |
| **Category 3 (High)**| $[0.70, 1.00]$ | $8.85$ | $3.20$ | $2.765$ | $3.48\sigma$ | — |
| **Simultaneous Combined**| Inclusive | **$12.50$** | **$10.03$** | **$1.246$** | — | **$3.610\sigma \pm 0.052\sigma$** |

---

## 3. Parameter Precision

The 3-category simultaneous fit improves signal strength precision to **$\sigma_\mu = \pm 0.276$** ($+19.6\%$ improvement over Classical).
