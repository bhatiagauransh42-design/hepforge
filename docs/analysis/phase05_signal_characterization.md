# HEPForge Phase 5 — Signal Physics Dynamics & Kinematic Characterization

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-ANA-05-SIG`  
**Status:** Completed / Empirically Measured  
**Scope:** Production Modes, 4-Body Decay Kinematics, Resonant Lineshape & Diagnostic Audit  

---

## 1. Higgs Boson Production Dynamics ($m_H = 125.0\text{ GeV}$)

In proton-proton collisions at $\sqrt{s} = 8\text{ TeV}$ and $7\text{ TeV}$, the Standard Model Higgs boson is produced via four primary production mechanisms:

```
+---------------------------------------------------------------------------------------------------+
| 1. Gluon-Gluon Fusion (ggF):  g g -> H (via top-quark loop)       | ~ 87.2% (sigma ~ 19.3 pb)     |
| 2. Vector-Boson Fusion (VBF): q q -> q q H (t-channel W/Z fusion) | ~  7.1% (sigma ~  1.6 pb)     |
| 3. Associated Production (VH): q qbar -> W/Z H (Higgs-strahlung)   | ~  4.8% (sigma ~  1.1 pb)     |
| 4. Top-Associated (ttH):      g g / q qbar -> t tbar H            | ~  0.9% (sigma ~  0.2 pb)     |
+---------------------------------------------------------------------------------------------------+
```

The branching fraction for the 4-lepton "golden channel" is:

$$\mathcal{B}(H \to ZZ^* \to 4\ell) \approx 2.76 \times 10^{-4} \quad (\ell \in \{e, \mu\})$$

Yielding a combined scaled cross section $\sigma \times \mathcal{B} = 0.0065\text{ pb}$ at $8\text{ TeV}$ and $0.0057\text{ pb}$ at $7\text{ TeV}$.

---

## 2. Observable Diagnostic Audit

Every primary signal distribution is evaluated across four structured dimensions:

### 2.1 Four-Lepton Invariant Mass ($m_{4\ell}$)
* **Observation:** Sharp resonant peak centered at $125.0\text{ GeV}$ with channel-dependent experimental width ($\text{FWHM} = 3.53\text{ GeV}$ for $4\mu$, $6.28\text{ GeV}$ for $4e$, $4.85\text{ GeV}$ for $2e2\mu$).
* **Physics Explanation:** Direct 4-body invariant mass of the fundamental scalar resonance $H \to ZZ^* \to 4\ell$.
* **Statistical Relevance:** Primary continuous test statistic for the Phase 8 profile likelihood discovery fit.
* **Systematic Concern:** Lepton momentum scale calibration shifts ($\pm 0.2\text{--}0.5\%$) directly translate into peak position shifts.

### 2.2 Secondary $Z_2$ Invariant Mass ($m_{Z_2}$)
* **Observation:** Asymmetric distribution bounded strictly between $12.0\text{ GeV} < m_{Z_2} < 33.8\text{ GeV}$, peaking around $31.8\text{ GeV}$ ([fig02_signal_vs_background_kinematics.png](file:///d:/hep%20forge/figures/phase05/fig02_signal_vs_background_kinematics.png), top middle).
* **Physics Explanation:** Because $m_H \approx 125\text{ GeV}$ is below the $2 m_Z \approx 182.4\text{ GeV}$ on-shell threshold, the second $Z$ boson is forced off-shell with an upper bound $m_{Z_2} \le m_H - m_{Z_1} \approx 33.8\text{ GeV}$.
* **Statistical Relevance:** The most potent single physical discriminant against continuum $ZZ$ (which extends to $91.2\text{ GeV}$).
* **Systematic Concern:** Strongly correlated with $m_{4\ell}$ ($r = 0.68$), requiring mass decorrelation in ML feature spaces.

### 2.3 Lepton Transverse Momentum Hierarchy ($p_T^{\ell_1} > p_T^{\ell_2} > p_T^{\ell_3} > p_T^{\ell_4}$)
* **Observation:** Reconstructed leptons exhibit a pronounced hierarchy: $p_T^{\ell_1} \approx 45.6 \pm 16.2\text{ GeV}$, $p_T^{\ell_2} \approx 28.9 \pm 10.8\text{ GeV}$, $p_T^{\ell_3} \approx 18.5 \pm 7.4\text{ GeV}$, and trailing $p_T^{\ell_4} \approx 11.4 \pm 5.2\text{ GeV}$.
* **Physics Explanation:** On-shell $Z_1$ decay products carry higher transverse momentum ($p_T \sim m_Z/2$), while off-shell $Z_2^*$ decay products share the remaining energy ($p_T \sim m_{Z_2}/2 \sim 15\text{ GeV}$).
* **Statistical Relevance:** Justifies the tiered baseline kinematic thresholds ($p_T > 20, 10, 5/7\text{ GeV}$).
* **Systematic Concern:** Low trailing lepton momentum ($p_T^{\ell_4} \sim 10\text{ GeV}$) is sensitive to muon chamber and tracking trigger thresholds.

### 2.4 Collins-Soper Helicity & Production Angles ($\cos\theta^*, \Phi$)
* **Observation:** Production angle $\cos\theta^*$ is flat across $[-1, 1]$, and decay plane angle $\Phi$ exhibits a characteristic scalar modulated profile $\sim 1 + 0.3\cos(2\Phi)$ ([fig02_signal_vs_background_kinematics.png](file:///d:/hep%20forge/figures/phase05/fig02_signal_vs_background_kinematics.png), bottom).
* **Physics Explanation:** Standard Model Higgs boson is a $CP$-even spin-0 scalar particle ($J^{CP} = 0^{++}$), producing isotropic decay in the center-of-mass frame and parity-conserving inter-plane correlations.
* **Statistical Relevance:** Essential pre-ML features for separating spin-0 Higgs signal from spin-1/2 $q\bar{q} \to ZZ$ continuum.
* **Systematic Concern:** Completely decorrelated from $m_{4\ell}$ ($|r| < 0.02$), making them zero-sculpting ML features.
