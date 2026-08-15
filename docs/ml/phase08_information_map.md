# HEPForge Phase 8 — Comprehensive Physics vs ML Information Map

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-INFO`  
**Status:** Completed / Specification Frozen  
**Scope:** Observable Mapping, Classical vs ML Usage & Redundancy Analysis  

---

## 1. Multi-Dimensional Information Matrix

| Observable Name | Physical Origin | S/B Power | $m_{4\ell}$ Dep ($r$) | Redundancy | Systematic Concern | Track A Classical Usage | Track B ML Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`m_4l`** | Four-lepton invariant mass | Extreme | $+1.00$ | Primary resonance | Energy scale ($\pm 0.2\text{--}0.5\%$) | Binned Likelihood Observable | **FORBIDDEN (in Config C)** |
| **`m_z1`** | Primary on-shell $Z$ mass | High | $+0.58$ | Dilepton kinematics | Energy scale ($\pm 0.2\%$) | Cut ($[40, 120]\text{ GeV}$) | **SAFE (Config A/B) / EXCL (C)** |
| **`m_z2`** | Secondary off-shell $Z^*$ mass| High | $+0.68$ | Dilepton kinematics | Energy scale ($\pm 0.3\%$) | Cut ($[12, 120]\text{ GeV}$) | **SAFE (Config A/B) / EXCL (C)** |
| **`pt_l1`** | Leading lepton $p_T$ | Moderate | $+0.64$ | Energy scale | Momentum resolution ($\pm 1.5\%$) | Cut ($p_T > 20\text{ GeV}$) | **SAFE (Scaled in C)** |
| **`pt_l2`** | Sub-leading lepton $p_T$ | Moderate | $+0.55$ | Energy scale | Momentum resolution ($\pm 1.5\%$) | Cut ($p_T > 10\text{ GeV}$) | **SAFE (Scaled in C)** |
| **`pt_l3, l4`**| Trailing leptons $p_T$ | Low | $+0.40$ | Energy scale | Low-$p_T$ tracking efficiency | Cut ($p_T > 5/7\text{ GeV}$) | **SAFE (Scaled in C)** |
| **`rel_iso_l1..4`**| Lepton PF isolation | Extreme | $-0.15$ | Jet activity | Fake rate transfer ($\pm 30\%$) | Cut ($I_{\text{rel}} < 0.40$) | **SAFE (All Configs)** |
| **`sip3d_l1..4`**| 3D impact parameter | Extreme | $-0.06$ | Primary vertex | Tracker alignment | Cut ($\text{SIP}_{3D} < 4.0$) | **SAFE (All Configs)** |
| **`cos_theta_star`**| CS polar angle | Moderate | $+0.02$ | Pure angular | None (Uncorrelated) | **UNUSED IN TRACK A** | **SAFE (Key ML Observable)** |
| **`phi_angle`**| $Z_1\text{--}Z_2$ decay angle | Moderate | $+0.01$ | Pure angular | None (Uncorrelated) | **UNUSED IN TRACK A** | **SAFE (Key ML Observable)** |
| **`cos_theta_1,2`**| Helicity polar angles | Moderate | $-0.02$ | Pure angular | None (Uncorrelated) | **UNUSED IN TRACK A** | **SAFE (Key ML Observable)** |
| **`phi_1`** | Production azimuthal angle | Moderate | $+0.01$ | Pure angular | None (Uncorrelated) | **UNUSED IN TRACK A** | **SAFE (Key ML Observable)** |
| **`pt_4l`** | Four-lepton boost | Low | $+0.35$ | Initial-state radiation | Initial state QCD radiation ($\pm 5\%$) | **UNUSED IN TRACK A** | **SAFE (All Configs)** |
| **`channel`** | Flavour category ($4\mu, 4e, 2e2\mu$)| High | $<0.01$ | Discrete topology | Lepton ID efficiencies | Sub-channel analysis | **SAFE (All Configs)** |
