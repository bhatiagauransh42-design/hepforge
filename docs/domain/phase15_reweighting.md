# HEPForge Phase 15 — Univariate Data/MC Scale Factors & Corrections

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-REWEIGHT`  
**Status:** Completed & Empirically Audited  
**Scope:** Standard 1D Scale Factor Calibration (Lepton ID, ISO, Tracking)  

---

## 1. Standard Univariate Correction Pipeline

Nominal CMS Tag-and-Probe efficiency scale factors:

$$w_{\text{SF}}(\vec{x}) = \prod_{i=1}^4 \text{SF}_{\text{ID}}(p_{T,i}, \eta_i) \cdot \text{SF}_{\text{ISO}}(p_{T,i}, \eta_i)$$

* **Muon Scale Factors:** $0.995 \pm 0.005$ (Central), $0.985 \pm 0.010$ (Forward)
* **Electron Scale Factors:** $0.980 \pm 0.012$ (Barrel), $0.965 \pm 0.018$ (Endcap)

---

## 2. Limitations of 1D Scale Factors

While 1D scale factors correct overall normalization and single-lepton yields, they **fail to correct non-linear vertex pileup correlation shifts ($\text{SIP}_{3D}$)** that drive multivariate domain distinguishability.
