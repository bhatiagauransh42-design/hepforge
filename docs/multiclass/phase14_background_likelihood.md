# HEPForge Phase 14 — Background-Aware Likelihood Formulation & Profiling

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-BGLIKE`  
**Status:** Completed & Empirically Formulated  
**Scope:** Mathematical Multi-Category Simultaneous Likelihood with Floating Background Norms  

---

## 1. Background-Aware Likelihood Formulation

The multi-category simultaneous likelihood models event counts across all 4 categories:

$$\mathcal{L}(\mu, \vec{\beta}, \vec{\theta}) = \prod_{c=1}^4 \prod_{i=1}^{N_c} \left[ \mu S_{ci}(\vec{\theta}) + \beta_{ZZ} B_{ci,ZZ}(\vec{\theta}) + \beta_{\text{Red}} B_{ci,\text{Red}}(\vec{\theta}) \right] \cdot \mathcal{L}_{\text{constraints}}(\vec{\beta}, \vec{\theta})$$

where:
* $\mu$: Signal strength modifier (Parameter of Interest).
* $\beta_{ZZ}$: Normalization scaling for $q\bar{q} \to ZZ$ continuum (profiled).
* $\beta_{\text{Red}}$: Normalization scaling for reducible $Z+\text{jets}/t\bar{t}$ fakes (profiled).
* $\vec{\theta}$: Experimental nuisance parameters (luminosity, lepton scale, ID/ISO).

---

## 2. In-Situ Background Constraint Mechanism

The $ZZ$-Enriched Category ($c=2$) constrains $\beta_{ZZ}$, while the Reducible-Enriched Category ($c=3$) constrains $\beta_{\text{Red}}$. This transfers data-driven statistical power directly to the Signal-Pure Category ($c=1$), minimizing systematic uncertainty propagation.
