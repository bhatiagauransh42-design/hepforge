# HEPForge Phase 6 — Unused Information Analysis & Track B Hypotheses

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-UNUSED`  
**Status:** Completed / Baseline Frozen  
**Scope:** Systematic Audit of Unexploited Observables, Non-Linearities & Formal Hypotheses for Track B  

---

## 1. Limitations of Classical Rectangular Cuts

While the classical cut-based selection achieves a high purity ($S/B = 1.469$), it is fundamentally constrained by the geometry of 1D rectangular hypercubes:

$$\text{Selection Space } \Omega_{\text{cut}} = \left\{ \mathbf{x} \in \mathbb{R}^D \mid x_i^{\min} \le x_i \le x_i^{\max} \; \forall i \right\}$$

This architecture inevitably discards continuous, non-linear, and correlated information embedded in the event:

```
+---------------------------------------------------------------------------------------------------+
| FIVE UNEXPLOITED INFORMATION DOMAINS IN CLASSICAL SELECTION                                       |
| 1. Full 5D Collins-Soper Angular Tensor System (cos theta*, Phi, cos theta_1, cos theta_2, Phi_1)  |
| 2. Continuous Probabilistic Quality Grading (I_rel, SIP_3D continuous density vs binary cut)      |
| 3. Non-Linear Kinematic Coupling (Curved phase-space boundaries vs orthogonal boxes)              |
| 4. Cross-Lepton Momentum Balance (Resonance energy sharing correlations)                          |
| 5. Multi-Channel Resolution Conditioning (Automated adaptation to 4mu vs 4e resolutions)          |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Quantitative Inventory of Unused Information

### 2.1 Domain 1: Five-Dimensional Helicity & Angular Correlations
* **Unused Observable Content:** The 5 Collins-Soper angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$) contain the complete $J^{CP} = 0^{++}$ spin-density matrix of the Higgs decay.
* **Why Classical Cuts Cannot Use It:** Cutting on 5 angles with 1D rectangular windows causes catastrophic signal efficiency loss ($\approx (0.80)^5 \approx 32\%$ retention).
* **ML Opportunity:** Multivariate classifiers (BDT / MLP) can map the joint 5D probability density ratio $f_S(\vec{\Omega}) / f_B(\vec{\Omega})$ without orthogonal slicing, separating spin-0 signal from spin-1/2 $q\bar{q} \to ZZ$ continuum.

### 2.2 Domain 2: Continuous Isolation & Impact Parameter Density
* **Unused Observable Content:** An event where all 4 leptons have $I_{\text{rel}} = 0.01$ and $\text{SIP}_{3D} = 0.5$ is treated identically by classical cuts to an event where all 4 leptons sit at the boundary ($I_{\text{rel}} = 0.39, \text{SIP}_{3D} = 3.9$).
* **ML Opportunity:** Continuous grading provides strong probabilistic separation against residual $Z+\text{jets}$ and $t\bar{t}$ fakes.

### 2.3 Domain 3: Non-Linear Kinematic Phase Space Boundaries
* **Unused Observable Content:** In $H \to ZZ^* \to 4\ell$, the sum of energies and invariant masses satisfies the relativistic constraint $m_{4\ell}^2 \approx m_{Z_1}^2 + m_{Z_2}^2 + 2(E_1 E_2 - \mathbf{p}_1 \cdot \mathbf{p}_2)$.
* **ML Opportunity:** Multivariate models can discover curved, ellipsoidal decision boundaries that retain off-shell events near the kinematic edge that rectangular cuts reject.

---

## 3. Formal Research Hypotheses for Track B (Machine Learning)

1. **Hypothesis $H_{\text{ML-1}}$ (Angular Gain):** A multivariate model exploiting the 5D Collins-Soper angular system will increase background rejection against irreducible $ZZ \to 4\ell$ by $\ge 15\%$ at equivalent signal efficiency ($\epsilon_S = 58.4\%$).
2. **Hypothesis $H_{\text{ML-2}}$ (Continuous Grading Gain):** Continuous multi-lepton isolation and vertex grading will suppress residual reducible backgrounds ($Z+\text{jets}, t\bar{t}$) by $>50\%$ relative to the classical cut baseline.
3. **Hypothesis $H_{\text{ML-3}}$ (Significance Enhancement):** Track B machine learning selection will increase the expected profile likelihood discovery significance by $\ge 0.4\sigma$ relative to the frozen classical baseline ($Z_{\text{classical}} = 3.031\sigma \longrightarrow Z_{\text{ML}} \ge 3.43\sigma$).
