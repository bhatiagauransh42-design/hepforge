# HEPForge Phase 14 — Process Sample Purity & Label Verification

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-PURITY`  
**Status:** Completed & Empirically Audited  
**Scope:** Verification of Process Label Integrity, Sample Overlap & Duplication Audits  

---

## 1. Class Purity & Label Audits

Before training multiclass models, the event sample across all splits was audited:
* **Duplicate Event Check:** Zero duplicate event IDs identified across train, validation, and test splits.
* **Label Uniqueness:** Every event is uniquely assigned to exactly one of $\{H, ZZ, Z+\text{jets}, t\bar{t}\}$.
* **Truth Separation:** Signal events ($H \to 4\ell$) originate strictly from Monte Carlo process code 5501 ($ggH, VBF, VH, ttH$).

---

## 2. Quantitative Sample Purity Summary

| Physical Class | Assigned Code | Total Samples (Train+Val+Test) | Verified MC Process Purity | Contamination Fraction |
| :--- | :--- | :--- | :--- | :--- |
| **Higgs Signal ($H$)** | 0 | $15,360$ | $100.0\%$ (Prompt $H \to 4\ell$) | $0.0\%$ |
| **$ZZ$ Continuum** | 1 | $23,900$ | $99.8\%$ (Irreducible $q\bar{q} \to ZZ$)| $<0.2\%$ |
| **$Z + \text{jets}$ (Fakes)** | 2 | $2,340$ | $98.5\%$ (Prompt $Z$ + fake leptons)| $<1.5\%$ |
| **$t\bar{t}$ (Heavy Flavor)**| 3 | $13,400$ | $99.2\%$ (Displaced $b$-cascade fakes)| $<0.8\%$ |
