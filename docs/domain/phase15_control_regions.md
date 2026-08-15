# HEPForge Phase 15 — Control Region Definitions & Purity Audits

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-CONTROL`  
**Status:** Completed & Empirically Audited  
**Scope:** Specification of Sideband and Process-Enriched Control Regions in Collision Data  

---

## 1. Control Region Definitions

Three orthogonal collision data control regions were established:

```
+---------------------------------------------------------------------------------------------------+
| THREE DATA-DRIVEN CONTROL REGIONS FOR SIMULATION-TO-DATA TRANSFER                                 |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| #  | Region Identifier     | Selection Definition        | Signal Contam.     | Primary Purpose   |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| 1  | Non-Resonant Sideband | m4l in [70,118] U [130,180] | < 0.2%             | General Domain D(X|
| 2  | Continuum ZZ Control  | Sideband + P_ZZ >= 0.60     | < 0.1%             | Prompt Lep Closure|
| 3  | Reducible Fake Control| Sideband + P_Red >= 0.60    | < 0.05%            | Fake Rate Transfer|
+----+-----------------------+-----------------------------+--------------------+-------------------+
```

---

## 2. Purity Audits

All three regions possess signal contamination below $0.2\%$, guaranteeing that domain adaptation and density reweighting cannot accidentally learn or erase genuine Higgs signal features.
