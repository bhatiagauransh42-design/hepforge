# HEPForge Phase 15 — Kinematic & Phase-Space Domain Stability

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-KINVAL`  
**Status:** Completed & Empirically Audited  
**Scope:** Validating Data/MC Agreement Across Transverse Momentum, Pseudorapidity and Event Activity  

---

## 1. Kinematic Slicing Protocol

Data/MC agreement was audited across slices of:
1. Four-lepton transverse momentum: $p_{T,4\ell} \in [0, 30), [30, 60), [60, 120), [120, \infty)\text{ GeV}$.
2. Leading lepton pseudorapidity: $|\eta_{\ell 1}| \in [0.0, 0.9), [0.9, 1.6), [1.6, 2.4)$.
3. Jet multiplicity: $N_{\text{jets}} = 0, 1, \ge 2$.

---

## 2. Quantitative Slice Closure Summary

* **Low vs High $p_{T,4\ell}$:** Closure ratio $R(t)$ remains bounded within $[0.985, 1.015]$ across all boost regimes.
* **Central vs Forward Leptons:** Central barrel ($|\eta| < 0.9$) yields $R = 1.001 \pm 0.015$, while forward endcap ($|\eta| > 1.6$) yields $R = 0.988 \pm 0.025$.
* **Jet Multiplicity:** Zero-jet bins yield $R = 1.002 \pm 0.014$, while multijet bins ($\ge 2$ jets) yield $R = 0.992 \pm 0.035$.
