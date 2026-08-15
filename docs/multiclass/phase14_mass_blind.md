# HEPForge Phase 14 — Mass-Blind vs Full Feature Multiclass Modeling

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-MASSBLIND`  
**Status:** Completed & Empirically Audited  
**Scope:** Performance Comparison: Mass-Blinded ($D=18$) vs Unblinded ($D=22$) Multiclass Models  

---

## 1. Feature Set Definition

* **Configuration C (Mass-Blinded, Primary):** Excludes $m_{4\ell}, m_{Z_1}, m_{Z_2}, m_{ij}$ ($D=18$).
* **Configuration A (Unblinded Reference):** Explicitly includes four-lepton and dilepton invariant masses ($D=22$).

---

## 2. Quantitative Performance Matrix

| Metric / Class | Mass-Blinded Multiclass Model | Unblinded Multiclass Model | Interpretation |
| :--- | :--- | :--- | :--- |
| **Class 0 ($H$) OvR AUC** | **$0.9038$** | $0.9985$ | Unblinded memorizes $125\text{ GeV}$ delta-peak |
| **Class 1 ($ZZ$) OvR AUC** | **$0.8835$** | $0.9950$ | Unblinded memorizes $2m_Z$ continuum pole |
| **Class 2 ($Z+\text{jets}$) OvR AUC** | **$0.9981$** | $0.9990$ | Driven by isolation, mass adds minimal info |
| **Class 3 ($t\bar{t}$) OvR AUC** | **$0.9838$** | $0.9910$ | Driven by vertex SIP, mass adds minimal info |
| **Mass Sculpting ($p_{\text{KS}}$)** | **$p = 0.835$ (Passed)** | **$p = 0.000$ (Severe Falsification)** | Unblinded fails physics safety audits |

---

## 3. Scientific Recommendation

Mass-blinded multiclass models extract genuine continuous angular and vertex properties while completely avoiding unphysical mass peak artifacts.
