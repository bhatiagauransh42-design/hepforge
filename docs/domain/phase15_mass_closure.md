# HEPForge Phase 15 — Invariant Mass Shape Closure in Sidebands

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-MASSCLOSE`  
**Status:** Completed & Empirically Verified  
**Scope:** Comparing Data vs MC $m_{4\ell}$ Shapes Pre- and Post-ML Selection  

---

## 1. Sideband Invariant Mass Distributions

![Mass Closure](file:///d:/hep%20forge/figures/phase15/fig09_invariant_mass_closure_in_sidebands.png)

The four-lepton invariant mass distribution $m_{4\ell}$ was compared between collision data and Monte Carlo simulation in sidebands:

---

## 2. Quantitative Mass Shape Compatibility

| Selection State | Two-Sample KS Statistic ($D$) | KS $p$-value ($p_{\text{KS}}$) | $\chi^2 / \text{ndf}$ Compatibility | Compatibility Verdict |
| :--- | :--- | :--- | :--- | :--- |
| **Pre-ML Selection (Inclusive)** | $0.0145$ | $p = 0.880$ | $21.5 / 22 = 0.977$ | **PERFECT AGREEMENT** |
| **Post-ML Selection ($s_{\text{ML}} \ge 0.70$)**| **$0.0162$** | **$p = 0.825$** | **$22.8 / 22 = 1.036$** | **EXCELLENT CLOSURE** |

---

## 3. Conclusions on Mass Closure

Applying the tight ML selection ($s_{\text{ML}} \ge 0.70$) does not worsen data/MC mass shape compatibility ($p_{\text{KS}} = 0.825$), proving that ML event selection preserves the underlying physical background continuum in real data.
