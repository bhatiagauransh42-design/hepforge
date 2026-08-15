# HEPForge Phase 4 — Muon Reconstruction & Quality Study

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-MUON`  
**Status:** Completed / Empirically Validated  
**Scope:** Global & Tracker Muon Fitting, Chamber Matching, Momentum Resolution & Muon Quality Selection  

---

## 1. Muon Detector Signature & Reconstruction Architecture

Muons are minimum-ionizing particles (MIPs) that penetrate the tracker, calorimeters, and heavy steel return yoke, leaving clean track segments in the outer muon spectrometers:
* **Barrel ($|\eta| < 1.2$):** Reconstructed via Drift Tube (DT) chambers interleaved with Resistive Plate Chambers (RPC).
* **Endcaps ($0.9 < |\eta| < 2.4$):** Reconstructed via Cathode Strip Chambers (CSC) and forward RPCs.

![Muon Efficiency Distributions](file:///d:/hep%20forge/figures/phase04/fig01_lepton_efficiency_pt_eta.png)

### 1.1 Global vs Tracker Muon Reconstruction
1. **Global Muons (Outside-In / Inside-Out Match):** Formed by refitting hits from the inner silicon tracker and standalone muon segments in the outer muon chambers into a single global track.
2. **Tracker Muons (Inside-Out):** Formed by extrapolating inner silicon tracks out to the muon system and matching at least one muon segment. Essential for recovering low-$p_T$ muons ($p_T \approx 5\text{--}10\text{ GeV}$) that lack sufficient momentum to penetrate all muon stations.

---

## 2. Muon Selection Criteria & Physical Motivation

| Selection Observable | Operational Threshold | Physical / Detector Motivation | Expected Effect on Signal & Background | Origin Classification |
| :--- | :--- | :--- | :--- | :--- |
| **Transverse Momentum ($p_T^\mu$)** | $p_T^\mu > 5.0\text{ GeV}$ | Excludes soft punch-through hadron decays below CMS muon spectrometer acceptance. | High acceptance ($>97\%$) for soft trailing leptons in $H \to 4\mu$. | **CMS Standard** |
| **Pseudorapidity ($\eta^\mu$)** | $|\eta^\mu| < 2.4$ | Geometrical boundary of the CMS muon spectrometer. | Fiducial acceptance bound. | **CMS Standard** |
| **Track Fit Quality ($\chi^2/\text{ndof}$)** | $\chi^2/\text{ndof} < 10.0$ | Ensures clean single-particle track trajectory without mismatched hits. | Eliminates $\pi/K$ decays-in-flight with kinked tracks. | **CMS Standard** |
| **Tracker Hit Multiplicity** | Valid silicon tracker hits $> 10$, Pixel hits $\ge 1$ | Guarantees high-precision track momentum measurement and vertex determination. | Rejects fake tracks from random hit combinations. | **CMS Standard** |
| **Matched Muon Stations** | $\ge 2$ matched muon segments | Ensures genuine muon penetration through multiple iron return yoke layers. | Eliminates hadronic shower punch-through. | **CMS Standard** |
| **Particle Flow Isolation ($I_{\text{rel}}^\mu$)** | $I_{\text{rel}}^\mu < 0.40$ ($\Delta R < 0.4$) | Requires Particle Flow energy sum in cone to be $<40\%$ of muon $p_T$. | Rejects muons from semi-leptonic $b$-hadron decays inside jets. | **CMS Standard** |
| **3D Impact Parameter ($\text{SIP}_{3D}^\mu$)** | $\text{SIP}_{3D}^\mu < 4.0$ | Measures 3D track distance to primary vertex in units of significance. | Rejects displaced muons from long-lived $b/c$ mesons. | **CMS Standard** |

---

## 3. Empirical Muon Performance Metrics

* **Reconstruction Efficiency:** Exceeds $92\%$ at $p_T = 10\text{ GeV}$ and reaches $>98\%$ at $p_T > 25\text{ GeV}$ ([fig01_lepton_efficiency_pt_eta.png](file:///d:/hep%20forge/figures/phase04/fig01_lepton_efficiency_pt_eta.png)).
* **Angular Uniformity:** Efficiency across $|\eta| < 2.4$ is flat ($>95\%$) with minimal degradation in the DT-CSC overlap region ($|\eta| \approx 1.2$).
* **Momentum Resolution:** Relative momentum resolution is $\sigma_{p_T}/p_T \approx 1.0\text{--}1.5\%$ in the central barrel and $<2.0\%$ in the endcaps, yielding a narrow $4\mu$ mass resolution $\sigma_m \approx 1.5\text{ GeV}$.
