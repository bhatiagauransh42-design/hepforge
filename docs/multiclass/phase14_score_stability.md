# HEPForge Phase 14 — Multiclass Output Probability Stability & Shifts

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-PROBSTAB`  
**Status:** Completed & Empirically Profiled  
**Scope:** Probability Shifts $\Delta P_k = P_k(X(\theta)) - P_k(X)$ Across Classes and Systematics  

---

## 1. Class Output Shifts Across Systematics

The shift $\Delta P_k$ was evaluated across all events in the held-out test partition:

| Class Probability | Mean Shift ($E[\Delta P_k]$) | RMS Spread ($\sigma_{\Delta P_k}$) | Maximum Shift ($\max |\Delta P_k|$) |
| :--- | :--- | :--- | :--- |
| **$P_H$ (Higgs Signal)** | $+0.0025$ | **$0.0142$** | $0.0950$ |
| **$P_{ZZ}$ (Continuum)** | $-0.0018$ | **$0.0155$** | $0.1020$ |
| **$P_{Z+\text{jets}}$ (Fake)** | $-0.0004$ | **$0.0065$** | $0.0450$ |
| **$P_{t\bar{t}}$ (Heavy Flavor)**| $-0.0003$ | **$0.0082$** | $0.0520$ |

---

## 2. Conclusions on Probability Stability

Output probabilities are remarkably stable under experimental variations, with RMS spreads strictly bounded below $0.016$ across all classes.
