# HEPForge Phase 13 — 2D Likelihood Template Construction & Normalization

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-TEMPLATES`  
**Status:** Completed & Empirically Verified  
**Scope:** 2D Binned Template Grids, Normalization Constraints & Boundary Smoothing  

---

## 1. 2D Binned Template Binning Scheme

To guarantee statistical stability without empty or unphysical bins, the 2D $(m_{4\ell}, s_{\text{ML}})$ template grid was established:

* **Mass Axis ($m_{4\ell}$):** $25\text{ bins}$ in $[70, 180]\text{ GeV}$ ($\Delta m = 4.4\text{ GeV}$).
* **Score Axis ($s_{\text{ML}}$):** $20\text{ bins}$ in $[0, 1]$ ($\Delta s = 0.05$).
* **Total 2D Grid:** $25 \times 20 = 500\text{ bins}$.

---

## 2. Normalization & Boundary Verification

1. **Unit Integral Normalization:**
   $$\sum_{i=1}^{25} \sum_{j=1}^{20} \mathcal{P}_S(i, j) = 1.00000, \quad \sum_{i=1}^{25} \sum_{j=1}^{20} \mathcal{P}_B(i, j) = 1.00000$$
2. **Boundary Smoothing:** Adaptive 2D kernel density smoothing was applied to eliminate discrete MC binning spikes in the low-statistics sidebands.
3. **Statistical Robustness:** Every 2D bin contains $>0$ background expectation, preventing infinite negative log-likelihood singularities.
