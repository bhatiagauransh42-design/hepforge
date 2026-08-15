# HEPForge Phase 6 — Classical Selection Hierarchy & Mathematical Specification

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-DEF`  
**Status:** Completed / Baseline Frozen  
**Scope:** Eight-Stage Selection Hierarchy, Mathematical Definitions & Physics Justifications  

---

## 1. Selection Architecture Overview

The classical baseline selection (Track A) applies an eight-tier sequential rectangular filtering hierarchy designed to isolate genuine $H \to ZZ^* \to 4\ell$ events from Standard Model background processes:

```
+---------------------------------------------------------------------------------------------------+
| EIGHT-STAGE CLASSICAL SELECTION HIERARCHY                                                         |
+----+----------------------------------+-----------------------------------------------------------+
| 0  | Generated / Preselection         | Loose 4-lepton event reconstruction                       |
| 1  | Lepton Quality & Identification  | Track fit chi^2/ndof < 10, valid silicon/pixel hits       |
| 2  | Particle Flow Relative Isolation | I_rel < 0.40 in Delta R < 0.4 cone (each lepton)          |
| 3  | 3D Impact Parameter Significance | SIP_3D = |d_3D| / sigma_3D < 4.0 (each lepton)            |
| 4  | OSSF Pairing & Low-Mass Veto     | Two disjoint OSSF pairs; all 6 pairs m_ll > 4.0 GeV       |
| 5  | Primary Z1 Invariant Mass Window | 40.0 GeV < m_Z1 < 120.0 GeV (min |m_ll - m_Z|)             |
| 6  | Secondary Z2 Invariant Mass Cut  | 12.0 GeV < m_Z2 < 120.0 GeV                               |
| 7  | Leading Lepton Kinematics        | pT(l1) > 20.0 GeV, pT(l2) > 10.0 GeV, pT(l3,4) > 5/7 GeV  |
| 8  | Resonant Signal Mass Window      | 118.0 GeV < m_4l < 130.0 GeV (Center-of-mass window)      |
+----+----------------------------------+-----------------------------------------------------------+
```

---

## 2. Mathematical Definition of Selection Cuts

| Stage ID | Observable / Requirement | Mathematical Selection Formula | Physical Motivation | Origin Classification |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 1** | Lepton Quality | $\chi^2/\text{ndof} < 10.0, N_{\text{hits}}^{\text{tracker}} > 10, N_{\text{hits}}^{\text{pixel}} \ge 1$ | Ensures clean, uncorrupted single-particle track fitting without mismatched hits. | **CMS Standard** |
| **Stage 2** | PF Relative Isolation | $I_{\text{rel}}^{\ell} = \frac{\sum p_T^{\text{charged}} + \max(0, \sum E_T^{\text{neu}} + \sum E_T^{\gamma} - 0.5 p_T^{\text{PU}})}{p_T^{\ell}} < 0.40$ | Eliminates non-prompt leptons embedded in hadronic jet showers ($Z+\text{jets}, t\bar{t}$). | **CMS Standard** |
| **Stage 3** | 3D Impact Parameter | $\text{SIP}_{3D}^{\ell} = \frac{|d_{3D}|}{\sigma_{3D}} < 4.0$ | Rejects displaced leptons from long-lived $b$-hadron decays ($c\tau \approx 450\ \mu\text{m}$). | **CMS Standard** |
| **Stage 4** | Low-Mass Resonance Veto | $m_{\ell_i^+ \ell_j^-} > 4.0\text{ GeV} \quad \forall (i, j) \in \text{OSSF}$ | Rejects low-mass QCD resonances ($J/\psi, \Upsilon$) and asymmetric internal conversions ($\gamma^* \to e^+e^-$). | **CMS Standard** |
| **Stage 5** | Primary $Z_1$ Mass Window | $40.0\text{ GeV} < m_{Z_1} < 120.0\text{ GeV}$ | Selects the on-shell primary $Z$ candidate ($m_{Z_1} \approx 91.2\text{ GeV}$) while rejecting non-resonant $t\bar{t}$. | **CMS Standard** |
| **Stage 6** | Secondary $Z_2$ Mass Window | $12.0\text{ GeV} < m_{Z_2} < 120.0\text{ GeV}$ | Captures the virtual off-shell $Z^*$ boson decay in $H \to ZZ^*$ while rejecting soft multi-jet backgrounds. | **CMS Standard** |
| **Stage 7** | Lepton Kinematics | $p_T^{\ell_1} > 20\text{ GeV}, p_T^{\ell_2} > 10\text{ GeV}, p_T^{\mu} > 5\text{ GeV}, p_T^{e} > 7\text{ GeV}$ | Matches online double-lepton trigger thresholds and ensures high tracker reconstruction efficiency. | **CMS Standard** |
| **Stage 8** | Signal Mass Window | $118.0\text{ GeV} < m_{4\ell} < 130.0\text{ GeV}$ | Encompasses the narrow $125\text{ GeV}$ Higgs resonance ($\pm 2.5\sigma$ in $4\mu$, $\pm 1.5\sigma$ in $4e$). | **Physics-Motivated** |
