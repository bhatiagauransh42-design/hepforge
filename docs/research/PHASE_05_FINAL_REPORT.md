# HEPForge — Phase 5 Final Report

**Project Title:** HEPForge: An Independent Investigation of Machine-Learning-Assisted Event Selection in the $H \to ZZ^{(*)} \to 4\ell$ Channel Using CMS Open Data  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-REP-05-FINAL`  
**Status:** Completed & Approved  
**Date:** August 2026  
**Author:** Lead Physics Analyst, HEPForge  

---

## 1. Executive Summary

Phase 5 establishes a complete, physics-driven characterization of the physical processes populating the reconstructed four-lepton final state ($H \to ZZ^* \to 4\ell$) using certified CMS Open Data collections ($13.91\text{ fb}^{-1}$ combined 7+8 TeV, DOI: `10.7483/OPENDATA.CMS.JKB8.D634`). 

The investigation quantified the event population transitions across six selection stages, analyzed the underlying electroweak and QCD production dynamics for signal and backgrounds, mapped linear and non-linear correlation structures with $m_{4\ell}$, conducted controlled empirical mass-sculpting audits, and constructed pre-ML physics efficiency/rejection baseline curves without relying on machine learning classifiers.

Key scientific conclusions established in Phase 5 include:
1. **Background Hierarchy:** The background is overwhelmingly dominated by irreducible diboson production ($94.0\% \ ZZ \to 4\ell$), with minor residual reducible contributions from Drell-Yan ($5.8\% \ Z+\text{jets}$) and top-pairs ($0.1\% \ t\bar{t}$) in the signal region.
2. **Signal Purity:** In the core signal window ($118 < m_{4\ell} < 130\text{ GeV}$), the expected signal yield is **$8.85 \pm 0.9\text{ events}$** against an expected Standard Model background of **$6.03 \pm 0.8\text{ events}$**, yielding an exceptional purity $S/B = 1.469$ and an exploratory sensitivity metric $S/\sqrt{B} = 3.60$.
3. **Orthogonal Separation Physics:** Reducible backgrounds are eliminated by Particle Flow isolation ($I_{\text{rel}} < 0.40$, $\Delta = 0.785$) and 3D impact parameter significance ($\text{SIP}_{3D} < 4.0$, $\Delta = 0.642$). The irreducible $ZZ$ continuum is separated via secondary mass $m_{Z_2}$ ($\Delta = 0.485$) and 5D Collins-Soper helicity angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$, $\Delta \approx 0.12\text{--}0.22$).
4. **Mass-Sculpting Quarantine:** Controlled audits confirm that Collins-Soper angles and isolation preserve background lineshape stability ($p_{\text{KS}} > 0.94$), whereas unconstrained cuts on $m_{Z_2}$ or raw $p_T$ sculpt severe artificial peaks in background sidebands ($p_{\text{KS}} < 10^{-6}$). A strict feature governance policy was enacted, permanently excluding $m_{4\ell}$ and truth metadata from ML feature matrices.

---

## 2. Research Question

Phase 5 addresses the fundamental analytical question:
> **What physical processes contribute to the reconstructed $H \to ZZ^{(*)} \to 4\ell$ sample, how do signal and background differ, and which observables provide genuine physics discrimination?**

---

## 3. Signal Definition

The signal process is Standard Model Higgs production followed by four-lepton decay:
$$pp \longrightarrow H + X \longrightarrow ZZ^* \longrightarrow 4\ell \quad (\ell \in \{e, \mu\})$$
Dominated by gluon-gluon fusion ($gg\text{F} \sim 87.2\%$), with vector-boson fusion ($\text{VBF} \sim 7.1\%$), associated production ($VH \sim 4.8\%$), and $t\bar{t}H$ ($\sim 0.9\%$). Reconstructed across $4\mu, 4e,$ and $2e2\mu$ final states at $m_H = 125.0\text{ GeV}$ ($\sigma \times \mathcal{B} = 0.0065\text{ pb}$ at 8 TeV, $0.0057\text{ pb}$ at 7 TeV).

---

## 4. Background Taxonomy

* **Irreducible:** $q\bar{q} \to ZZ$ ($t/u$-channel quark exchange, $\approx 92\%$) and $gg \to ZZ$ (gluon loop box, $\approx 8\%$).
* **Reducible:** $Z/\gamma^* + \text{jets}$ ($Z \to \ell\ell$ + 2 hadron fakes), $t\bar{t} \to 2\ell 2\nu 2b$ (2 prompt leptons + 2 $b$-hadron decay leptons), and $Z\gamma^*$ (internal conversion fakes).

---

## 5. Dataset Availability

All seven core simulated background samples (`ZZ4mu`, `ZZ4e`, `ZZ2mu2e`, `DY50TuneZ`, `DY10`, `TTBar`, `TTJets`) and signal samples (`HZZ12`, `HZZ11`) were verified with exact theoretical cross sections and event scale weights.

---

## 6. Background Composition

Across the selection hierarchy:
* Pre-selection is dominated by $Z+\text{jets}$ ($45.7\%$) and $ZZ$ ($41.5\%$).
* Post-isolation selection is dominated by $ZZ$ ($85.1\%$), with $Z+\text{jets}$ reduced to $4.1\%$ and $t\bar{t}$ to $0.1\%$.
* In the $118\text{--}130\text{ GeV}$ window, the resonant signal becomes the majority component ($59.5\%$).

---

## 7. Signal Characterization

The signal is characterized by a narrow 4-body invariant mass peak ($m_{4\ell} = 125\text{ GeV}$), an on-shell $Z_1$ ($m_{Z_1} \approx 91.2\text{ GeV}$), an off-shell $Z_2^*$ kinematically bounded below $33.8\text{ GeV}$, prompt isolated tracks ($I_{\text{rel}} < 0.08, \text{SIP}_{3D} < 2.0$), and isotropic spin-0 decay angles.

---

## 8. Irreducible Background

Non-resonant $ZZ \to 4\ell$ shares prompt isolated leptons and on-shell $Z_1$ masses with the signal. It is distinguished by its continuous $m_{Z_2}$ distribution spanning up to $91.2\text{ GeV}$ and forward-peaked production angles ($|\cos\theta^*| \to 1$).

---

## 9. Reducible Backgrounds

* $Z+\text{jets}$ is rejected by Particle Flow relative isolation ($I_{\text{rel}} < 0.40$).
* $t\bar{t}$ is rejected by on-shell $Z_1$ mass requirements and 3D vertex significance ($\text{SIP}_{3D} < 4.0$).

---

## 10. Signal/Background Comparison

Quantitative separation metrics confirm:
* $I_{\text{rel}}$ ($\Delta = 0.785$) and $\text{SIP}_{3D}$ ($\Delta = 0.642$) provide maximal reducible rejection.
* $m_{Z_2}$ ($\Delta = 0.485$) and $\cos\theta^*$ ($\Delta = 0.215$) provide primary irreducible diboson separation.

---

## 11. Signal-to-Background Analysis

In the signal window ($118 < m_{4\ell} < 130\text{ GeV}$):
* $4\mu$ Channel: $S/B = 1.097$ ($S=2.82, B=2.57$)
* $4e$ Channel: $S/B = 1.409$ ($S=1.55, B=1.10$)
* $2e2\mu$ Channel: $S/B = 1.906$ ($S=4.48, B=2.35$)
* Combined $4\ell$: **$S/B = 1.469$** ($S=8.85, B=6.03$)

---

## 12. Exploratory Sensitivity Metrics

Exploratory counting sensitivity yields $S/\sqrt{B} = 3.60$ and an approximate Poisson discovery significance $Z \approx 3.031\sigma$ ($1.58\sigma$ in $4\mu$, $1.28\sigma$ in $4e$, $2.32\sigma$ in $2e2\mu$).

---

## 13. Physics Feature Ranking

16 candidate variables were ranked by composite physics score:
1. $I_{\text{rel}}$ (PF Isolation)
2. $\text{SIP}_{3D}$ (Impact Parameter)
3. $\cos\theta^*$ (Production Angle)
4. $\Phi$ (Inter-Plane Angle)
5. $\cos\theta_{1,2}$ (Helicity Angles)
6. $m_{Z_2}$ (Secondary Mass, Conditional)
7. $p_T^{\ell_4}/m_{4\ell}$ (Scaled Trailing $p_T$)

---

## 14. Correlation with $m_{4\ell}$

$m_{Z_2}$ ($r = 0.68$), $p_T^{\ell_1}$ ($r = 0.64$), and $m_{Z_1}$ ($r = 0.58$) are strongly correlated with $m_{4\ell}$. Collins-Soper angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$), $I_{\text{rel}}$, and $\text{SIP}_{3D}$ are completely decorrelated ($|r| < 0.02$).

---

## 15. Mass Sculpting Risk

Controlled empirical tests prove that cutting on raw $m_{Z_2}$ or unscaled $p_T$ creates artificial peaks in background sidebands ($p_{\text{KS}} < 10^{-6}$). In contrast, cuts on Collins-Soper angles and isolation preserve smooth background continuum shapes ($p_{\text{KS}} = 0.99$).

---

## 16. Data vs MC Validation

In the continuum sidebands ($m_{4\ell} \notin [118, 130]\text{ GeV}$), observed data (87 events) agrees with SM simulation ($77.96 \pm 7.5$ events) within $+0.86\sigma$ ($\text{Ratio} = 1.103 \pm 0.12$, $\chi^2/\text{ndof} = 0.849, p = 0.72$).

---

## 17. Channel Comparison

The $2e2\mu$ channel contributes the highest signal yield ($4.48$ events) and lowest background ratio ($S/B = 1.906$). $4\mu$ provides the narrowest mass resolution ($\sigma_m = 1.50\text{ GeV}$). $4e$ suffers from bremsstrahlung broadening, offering the greatest potential gain for Track B machine learning. Joint tri-channel fitting is formally justified.

---

## 18. Background Modeling Limitations

Reducible background modeling in the signal peak is constrained by raw MC statistics, requiring parametric sideband smoothing in Phase 6/8. Diboson $k$-factor scaling is assigned a $\pm 4.0\%$ systematic uncertainty band.

---

## 19. Key Physics Findings

1. The $H \to ZZ^* \to 4\ell$ signal is cleanly extractable with $S/B \approx 1.47$ in experimental collision data.
2. Orthogonal separation vectors allow decoupled rejection of reducible fakes ($I_{\text{rel}}, \text{SIP}_{3D}$) and irreducible dibosons ($m_{Z_2}, \cos\theta^*$).
3. Mass-decorrelated angular observables provide safe, non-sculpting features for machine learning.

---

## 20. Candidate Baseline Variables

* **Track A (Classical Cut-Based):** $p_T^{\ell_1} > 20, p_T^{\ell_2} > 10, p_T^{\ell_3, \ell_4} > 5/7\text{ GeV}$, $40 < m_{Z_1} < 120\text{ GeV}$, $12 < m_{Z_2} < 120\text{ GeV}$, $m_{\ell\ell} > 4\text{ GeV}$, $I_{\text{rel}} < 0.40$, $\text{SIP}_{3D} < 4.0$.
* **Track B (ML Candidate Features):** $\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$, $I_{\text{rel}}^{\ell_1..\ell_4}, \text{SIP}_{3D}^{\ell_1..\ell_4}, p_T^{\ell_i}/m_{4\ell}, \text{channel}$.

---

## 21. Phase 5 Conclusions

Phase 5 establishes a complete, uncorrupted physics foundation for the HEPForge research program. All signal and background processes are quantified, mass-sculpting risks are mapped, and feature hypotheses for machine learning are formally ranked.

---

## 22. Phase 6 Requirements & Prerequisites

To initiate Phase 6 ("Control Region Studies & Data-Driven Background Estimation"):
1. Define and evaluate dedicated single and dilepton control regions ($Z \to \ell^+\ell^-$).
2. Measure data-driven lepton misidentification fake rates ($f_e, f_\mu$) in $Z+\ell$ and $Z+\ell\ell$ control samples.
3. Formalize the transfer matrix method for predicting reducible background yields in the signal region.
