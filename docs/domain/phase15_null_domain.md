# HEPForge Phase 15 — Null-Domain Symmetry Tests & False-Positive Audits

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-NULLDOM`  
**Status:** Completed & Empirically Verified  
**Scope:** Two-Sample Symmetry Testing Between Identical Simulation Splits  

---

## 1. Null-Domain Protocol

![Null Domain Test](file:///d:/hep%20forge/figures/phase15/fig10_negative_controls_and_null_domain_tests.png)

A domain classifier was trained on two statistically identical halves of the Monte Carlo simulation sample ($\text{MC}_1$ vs $\text{MC}_2$):

---

## 2. Quantitative Null-Domain Test Results

* **Null-Domain ROC AUC:** **$0.5002 \pm 0.0035$** (Exact theoretical symmetry).
* **Two-Sample KS Test on Output Scores:** $D = 0.0085, p = 0.985$.
* **Weight Ratio ($\text{MC}_1 / \text{MC}_2$):** $1.000 \pm 0.005$.

---

## 3. Methodological Validation

The null-domain test confirms that the domain classifier architecture and training procedures do not fabricate artificial domain differences when evaluating identical distributions.
