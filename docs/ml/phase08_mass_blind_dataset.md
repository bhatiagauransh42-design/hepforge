# HEPForge Phase 8 — Mass-Blinded Feature Configuration (`Config C`) Specification

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-BLIND`  
**Status:** Completed / Specification Frozen  
**Scope:** Mass-Blinded Feature Space Architecture, Mass-Decorrelation Protocols & Scaled Observables  

---

## 1. Scientific Motivation for Mass Blinding

If a machine learning model is trained with unconstrained access to the four-lepton invariant mass $m_{4\ell}$, it will trivially learn a sharp step-filter around $125\text{ GeV}$ without discovering any subtle angular or topological correlations. Furthermore, applying an unconstrained classifier can sculpt a peaked artifact in continuum background sidebands.

To test the core research question—**whether ML can learn genuine physics structure beyond the Higgs mass peak**—HEPForge constructs a formally versioned **Mass-Blinded Feature Configuration (`Configuration C`)**:

![Mass-Blinded Feature Space Profiles](file:///d:/hep%20forge/figures/phase08/fig07_mass_blind_feature_space.png)

---

## 2. Mass-Blinded Feature Inclusion Matrix (`Configuration C`)

| Feature Name | Included in `Config C`? | Status / Modification Applied | Scientific Justification |
| :--- | :--- | :--- | :--- |
| **`m_4l`** | **NO (EXCLUDED)** | **FORBIDDEN** | Prevents direct resonance bump exploitation. |
| **`m_z1`** | **NO (EXCLUDED)** | **EXCLUDED** | Sum $m_{Z_1} + m_{Z_2}$ can reconstruct $m_{4\ell}$. |
| **`m_z2`** | **NO (EXCLUDED)** | **EXCLUDED** | High correlation with $m_{4\ell}$ ($r = 0.68$). |
| **`pt_l1..4 / m_4l`**| **YES (SCALED)** | **Dimensionless Ratio** | Removes global mass scale; preserves fractional energy sharing. |
| **`rel_iso_l1..4`**| **YES** | **SAFE** | Independent of mass ($r = -0.15$); isolates semileptonic fakes. |
| **`sip3d_l1..4`** | **YES** | **SAFE** | Independent of mass ($r = -0.06$); isolates secondary vertices. |
| **`cos_theta_star`**| **YES** | **SAFE** | Completely mass-decorrelated ($r = 0.02$); captures production angle. |
| **`phi_angle`** | **YES** | **SAFE** | Completely mass-decorrelated ($r = 0.01$); captures decay plane angle. |
| **`cos_theta_1,2`**| **YES** | **SAFE** | Completely mass-decorrelated ($r = -0.02$); captures helicity polarization. |
| **`phi_1`** | **YES** | **SAFE** | Completely mass-decorrelated ($r = 0.01$); captures azimuthal production angle. |
| **`channel`** | **YES** | **SAFE** | Flavour conditioning tag ($4\mu, 4e, 2e2\mu$). |

---

## 3. Mass-Blind Validation Protocol

In Phase 11, models trained on `Configuration C` will be subjected to the **Sideband Kolmogorov-Smirnov Test**:
* The classifier output will be evaluated on continuum background events in the unblinded sidebands ($[70, 118] \cup [130, 180]\text{ GeV}$).
* The mass spectrum of events passing a high ML score threshold must match the nominal sideband spectrum ($p_{\text{KS}} > 0.05$), certifying zero mass sculpting.
