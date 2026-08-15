# HEPForge Phase 14 — Background-Aware Categorization Scheme

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-BGCATS`  
**Status:** Completed & Empirically Defined  
**Scope:** Orthogonal Process-Enriched Event Categorization Architecture  

---

## 1. Categorization Scheme Definition

Events are partitioned into four disjoint categories based on calibrated multiclass scores:

```
+---------------------------------------------------------------------------------------------------+
| 4-TIER BACKGROUND-AWARE EVENT CATEGORIZATION SCHEME                                               |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| #  | Category Identifier   | Score Selection Logic       | Test Population    | Primary Function  |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| 1  | Signal-Pure Category  | P_H >= 0.70                 | N = 1,796 (21.6%)  | Drives Discovery Z|
| 2  | ZZ-Enriched Category  | P_ZZ >= 0.60 & P_H < 0.70   | N = 2,653 (31.9%)  | Constrains beta_ZZ|
| 3  | Reducible-Enriched    | P_Red >= 0.60 & P_H < 0.70  | N = 1,869 (22.5%)  | Constrains beta_Re|
| 4  | Diffuse / Ambiguous   | Remaining Events            | N = 1,988 (23.9%)  | Rate Conservation |
+----+-----------------------+-----------------------------+--------------------+-------------------+
```

---

## 2. Category Spectra Verification

![Enriched Spectra](file:///d:/hep%20forge/figures/phase14/fig09_background_enriched_regions_spectra.png)

* **Signal-Pure Region:** High Higgs concentration ($S/B = 1.31$ inclusive, $>2.7$ in mass peak).
* **$ZZ$-Enriched Region:** Clean $2m_Z$ continuum turn-on spectrum, virtually free from fake leptons ($<1\%$).
* **Reducible-Enriched Region:** Low-mass peaked distribution dominated by semi-leptonic heavy flavor and $Z+\text{jets}$ cascade decays.
