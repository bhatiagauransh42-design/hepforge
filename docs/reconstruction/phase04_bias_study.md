# HEPForge Phase 4 — Kinematic Reconstruction Biases & Systematic Triggers

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-BIAS`  
**Status:** Completed / Empirically Measured  
**Scope:** Kinematic Efficiency Dependencies, Acceptance Biases & Systematic Uncertainty Triggers  

---

## 1. Kinematic Bias Investigation

Reconstruction algorithms can exhibit non-uniform efficiencies across physical phase space, potentially distorting kinematic distributions or inducing selection biases:

$$\epsilon = \epsilon(m_{4\ell}, p_T^{4\ell}, y_{4\ell}, m_{Z_1}, m_{Z_2})$$

![Kinematic Reconstruction Biases](file:///d:/hep%20forge/figures/phase04/fig07_reconstruction_bias_kinematics.png)

---

## 2. Empirical Efficiency Dependencies

### 2.1 Dependence on Four-Lepton Invariant Mass ($m_{4\ell}$)
* **Turn-On Threshold:** Below $m_{4\ell} \approx 115\text{ GeV}$, the reconstruction efficiency dips from $68\%$ down to $\approx 40\%$ at $70\text{ GeV}$ ([fig07_reconstruction_bias_kinematics.png](file:///d:/hep%20forge/figures/phase04/fig07_reconstruction_bias_kinematics.png), left).
* **Physical Cause:** For low-mass resonances, the off-shell $Z^*$ mass is forced very low ($m_{Z_2} < 20\text{ GeV}$), which reduces the transverse momenta of trailing leptons $\ell_3$ and $\ell_4$ below the $5\text{--}7\text{ GeV}$ reconstruction threshold.
* **Impact on Signal Region:** In the core signal window ($118 < m_{4\ell} < 130\text{ GeV}$), the efficiency curve is flat ($\frac{d\epsilon}{dm} < 0.1\%/\text{GeV}$), ensuring zero lineshape distortion around $125\text{ GeV}$.

### 2.2 Dependence on Transverse Boost ($p_T^{4\ell}$)
* **Boost Enhancement:** Efficiency rises smoothly from $55\%$ at $p_T^{4\ell} \approx 0\text{ GeV}$ to $75\%$ at $p_T^{4\ell} > 60\text{ GeV}$ ([fig07_reconstruction_bias_kinematics.png](file:///d:/hep%20forge/figures/phase04/fig07_reconstruction_bias_kinematics.png), center).
* **Physical Cause:** Initial-state gluon radiation imparts transverse momentum to the 4-lepton system, boosting soft decay leptons above the $5\text{ GeV}$ detector threshold.

### 2.3 Dependence on Rapidity ($|y_{4\ell}|$)
* **Forward Geometric Falloff:** Efficiency is uniformly high ($>68\%$) across $|y_{4\ell}| < 1.5$, but drops sharply beyond $|y_{4\ell}| > 2.0$, reaching zero at $|y_{4\ell}| = 2.4$ ([fig07_reconstruction_bias_kinematics.png](file:///d:/hep%20forge/figures/phase04/fig07_reconstruction_bias_kinematics.png), right).
* **Physical Cause:** High rapidity pushes constituent leptons beyond the silicon tracker acceptance boundary ($|\eta| = 2.4$).

---

## 3. Systematic Uncertainty Triggers for Later Phases

This empirical bias study identifies the key instrumental uncertainties that must be incorporated into Phase 7 (Systematic Uncertainties) and Phase 8 (Statistical Inference):

| Systematic Source | Physical Mechanism | Magnitude in Analysis | Profiling Treatment in Phase 8 |
| :--- | :--- | :--- | :--- |
| **Muon Momentum Scale** | Tracker magnetic field mapping & alignment | $\pm 0.2\%$ on $m_{4\mu}$ | Nuisance parameter on Voigtian mean $\bar{x}$ |
| **Electron Energy Scale** | ECAL crystal temperature drift & calibration | $\pm 0.5\%$ on $m_{4e}$ | Nuisance parameter on Crystal Ball mean $\bar{x}$ |
| **Lepton ID / Iso Efficiency** | Particle Flow clustering & pileup variance | $\pm 1.5\%$ per $\mu$, $\pm 2.5\%$ per $e$ | Log-normal normalization constraint |
| **Bremsstrahlung Recovery Modeling** | GSF tracker material budget simulation | $\pm 2.0\%$ on $4e$ tail | Shape morphing nuisance parameter |
| **Luminosity Normalization** | CMS beam van der Meer scan calibration | $\pm 2.6\%$ (2012), $\pm 2.2\%$ (2011) | Log-normal global yield constraint |
