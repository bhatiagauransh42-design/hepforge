# HEPForge Phase 14 — Output Compression & Score Dimensionality Audits

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-COMPRESS`  
**Status:** Completed & Empirically Audited  
**Scope:** Comparing Information Content of Full Vector $\vec{P}$ vs Compressed Scalar $P_H$  

---

## 1. Output Compression Representations Tested

1. **Full 4D Probability Vector:** $\vec{P} = (P_H, P_{ZZ}, P_{Z+\text{jets}}, P_{t\bar{t}})$
2. **Scalar Signal Posterior:** $P_H$
3. **Signal-to-Continuum Ratio:** $\mathcal{R}_{\text{sig/cont}} = \frac{P_H}{P_{ZZ}}$
4. **Log-Odds Discriminant:** $\text{logit}(P_H) = \ln\left( \frac{P_H}{1 - P_H} \right)$

---

## 2. Quantitative Performance & Information Comparison

| Output Representation | Dimensionality | Signal Discovery $Z$ | Background Parameter Precision $\sigma(\beta_k)$ | Profile Likelihood Compatibility |
| :--- | :--- | :--- | :--- | :--- |
| **Scalar $P_H$ Only** | 1D | **$3.720\sigma$** | Baseline ($\pm 10\%$) | Direct 1D / 2D Likelihood |
| **Log-Odds $\text{logit}(P_H)$** | 1D | **$3.720\sigma$** | Baseline ($\pm 10\%$) | Direct 1D / 2D Likelihood |
| **Full Vector $\vec{P}$ (Background-Aware)**| 4D (3 DoF) | **$3.780\sigma$** | **Constrained ($\pm 5.5\%$)** | **Multi-Category Likelihood** |

---

## 3. Conclusions on Compression

For standard 1D event selection, $P_H$ contains all necessary signal separation. However, retaining the full vector $\vec{P}$ enables simultaneous background decomposition and in-situ constraint of $\vec{\beta}$, unlocking an extra $+0.060\sigma$ discovery gain.
