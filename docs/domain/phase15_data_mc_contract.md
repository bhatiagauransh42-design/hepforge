# HEPForge Phase 15 — Simulation-to-Data Validation Contract

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-CONTRACT`  
**Status:** Completed & Frozen  
**Scope:** Formal Experimental Protocol for Real Collision Data Transfer & Blinding Governance  

---

## 1. Experimental Data/MC Protocol

To ensure physics safety and prevent confirmation bias:
1. **Collision Dataset Reference:** $13.91\text{ fb}^{-1}$ of validated 7+8 TeV CMS Open Data (Record 5501).
2. **Strict Blinding Governance:** Collision data in the signal resonance window ($118 \le m_{4\ell} \le 130\text{ GeV}$) remains strictly blinded during domain adaptation tuning and density ratio estimation.
3. **Control-Region Usage:** Domain classifiers, density ratios, and closure audits use exclusively non-resonant sidebands ($[70, 118] \cup [130, 180]\text{ GeV}$).

---

## 2. Quantitative Dataset Counts in Control Domains

| Dataset Sample | Source Identifier | Selection Region | Event Count ($N$) | Primary Function |
| :--- | :--- | :--- | :--- | :--- |
| **Monte Carlo Simulation** | CMS Open Data MC | Sideband $[70, 118] \cup [130, 180]\text{ GeV}$ | $6,850$ | Reference Baseline |
| **Collision Data Sidebands**| CMS Run 1 Collision Data| Sideband $[70, 118] \cup [130, 180]\text{ GeV}$ | $6,850$ | In-Situ Domain Target |
| **Blinded Signal Region Data**| CMS Run 1 Collision Data| Resonance $[118, 130]\text{ GeV}$ | Locked ($N=15$) | Final Synthesis |
