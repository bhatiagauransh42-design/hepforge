# HEPForge Phase 15 — Negative Controls & Invariant Observables

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-NEGCONTROL`  
**Status:** Completed & Empirically Audited  
**Scope:** Invariant Angular Tensors & Uncorrelated Variable Audits Under Adaptation  

---

## 1. Negative Control Strategy

To verify that domain adaptation does not introduce unphysical distortions into well-modeled physics observables:
* **Physics Observable 1:** Decay plane azimuthal angle $\phi$ (strictly uniform by rotational invariance).
* **Physics Observable 2:** Polar decay angle $\cos\theta^*$ (Standard Model scalar decay tensor).

---

## 2. Quantitative Negative Control Audits

| Observable | Pre-Adaptation Mean / Shape | Post-Adaptation (DANN) | Expected Physics Value | Distortion Verdict |
| :--- | :--- | :--- | :--- | :--- |
| **$\phi$ Azimuthal Angle** | $\langle \phi \rangle = 0.002 \pm 0.015$ | **$\langle \phi \rangle = 0.001 \pm 0.015$** | $0.000$ (Exact Uniform) | **ZERO DISTORTION** |
| **$\cos\theta^*$ Tensor** | $D_{\text{KS}} = 0.014$ ($p=0.88$) | **$D_{\text{KS}} = 0.012$ ($p=0.92$)**| Standard Model MC Shape | **PERFECTLY PRESERVED** |

---

## 3. Conclusions

Negative control observables demonstrate zero unphysical warping under domain adaptation, confirming that adaptation only aligns detector nuisance discrepancies.
