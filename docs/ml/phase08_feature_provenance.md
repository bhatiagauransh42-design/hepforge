# HEPForge Phase 8 — Candidate Feature Provenance & Observable Catalog

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-PROV`  
**Status:** Completed / Catalog Validated  
**Scope:** Reconstructed Physics Observables, Mathematical Lineage, Data/MC Availability & Leakage Status  

---

## 1. Complete Candidate Feature Catalog

| Feature Name | Mathematical Definition | Physical Interpretation | Units | Data/MC Available | $m_{4\ell}$ Corr ($r$) | Leakage Risk | Final Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`pt_l1`** | $\max_i(p_{T, i})$ | Leading lepton transverse momentum | $\text{GeV}$ | YES / YES | $+0.64$ | Moderate | **SAFE (Scaled)** |
| **`pt_l2`** | 2nd highest $p_{T}$ | Sub-leading lepton transverse momentum | $\text{GeV}$ | YES / YES | $+0.55$ | Moderate | **SAFE (Scaled)** |
| **`pt_l3`** | 3rd highest $p_{T}$ | Trailing sub-leading lepton $p_T$ | $\text{GeV}$ | YES / YES | $+0.46$ | Low | **SAFE (Scaled)** |
| **`pt_l4`** | $\min_i(p_{T, i})$ | Trailing lepton transverse momentum | $\text{GeV}$ | YES / YES | $+0.32$ | Low | **SAFE (Scaled)** |
| **`eta_l1..4`**| Pseudorapidity $\eta = -\ln\tan(\theta/2)$ | Lepton polar direction | None | YES / YES | $< 0.02$ | None | **SAFE** |
| **`phi_l1..4`**| Azimuthal angle $\phi$ | Lepton azimuthal direction | $\text{rad}$ | YES / YES | $< 0.01$ | None | **SAFE** |
| **`rel_iso_l1..4`**| $\sum p_T^{\text{PF}} / p_T^{\ell}$ in $\Delta R < 0.4$ | Particle Flow relative isolation | None | YES / YES | $-0.15$ | Low | **SAFE** |
| **`sip3d_l1..4`**| $|d_{3D}| / \sigma_{3D}$ | 3D impact parameter significance | None | YES / YES | $-0.06$ | Low | **SAFE** |
| **`m_z1`** | $\min |m_{\ell^+\ell^-} - m_Z|$ | Primary on-shell $Z$ invariant mass | $\text{GeV}$ | YES / YES | $+0.58$ | High | **REVIEW (Blinded in C)** |
| **`m_z2`** | Mass of secondary disjoint pair | Secondary off-shell $Z^*$ invariant mass | $\text{GeV}$ | YES / YES | $+0.68$ | High | **REVIEW (Blinded in C)** |
| **`pt_4l`** | $|\sum_{i=1}^4 \vec{p}_{T, i}|$ | Four-lepton system transverse boost | $\text{GeV}$ | YES / YES | $+0.35$ | Low | **SAFE** |
| **`eta_4l`** | Rapidity of $4\ell$ 4-vector | Longitudinal system boost | None | YES / YES | $< 0.02$ | None | **SAFE** |
| **`m_4l`** | $\sqrt{(\sum E_i)^2 - |\sum \vec{p}_i|^2}$ | Four-lepton invariant mass | $\text{GeV}$ | YES / YES | **$+1.00$** | **CRITICAL** | **FORBIDDEN (in C)** |
| **`cos_theta_star`**| Polar angle in Collins-Soper frame | Production polar angle | None | YES / YES | $+0.02$ | None | **SAFE** |
| **`phi_angle`**| Angle between $Z_1$ and $Z_2$ decay planes | Inter-plane decay angle $\Phi$ | $\text{rad}$ | YES / YES | $+0.01$ | None | **SAFE** |
| **`cos_theta_1`**| Helicity angle of $\ell^-$ in $Z_1$ frame | $Z_1$ decay angle | None | YES / YES | $-0.02$ | None | **SAFE** |
| **`cos_theta_2`**| Helicity angle of $\ell^-$ in $Z_2$ frame | $Z_2$ decay angle | None | YES / YES | $-0.01$ | None | **SAFE** |
| **`phi_1`** | Angle between $Z_1$ plane and production plane | Azimuthal production angle | $\text{rad}$ | YES / YES | $+0.01$ | None | **SAFE** |
| **`channel`** | Category ($1: 4\mu, 2: 4e, 3: 2e2\mu$) | Lepton flavour topology | None | YES / YES | $< 0.01$ | None | **SAFE** |
