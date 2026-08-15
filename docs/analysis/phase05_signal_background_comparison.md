# HEPForge Phase 5 — Signal vs Background Physical Discrimination Matrix

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-ANA-05-COMP`  
**Status:** Completed / Empirically Measured  
**Scope:** Physics Separation Power ($\Delta$), Signal Efficiency ($\epsilon_S$) & Background Rejection ($R_B$)  

---

## 1. Mathematical Separation Formalism

To quantify the intrinsic discriminating power of candidate physics observables without invoking machine learning classifiers, HEPForge calculates the statistical **separation metric** $\Delta$:

$$\Delta(X) = \frac{1}{2} \int_{-\infty}^{+\infty} \frac{\left( f_S(x) - f_B(x) \right)^2}{f_S(x) + f_B(x)} \, dx$$

Where:
* $f_S(x)$: Probability density function of observable $X$ for the signal ($H \to 4\ell$).
* $f_B(x)$: Probability density function of observable $X$ for the total Standard Model background.
* $\Delta = 0$: Identical distributions (zero discrimination).
* $\Delta = 1$: Completely disjoint distributions (perfect discrimination).

![Physics Efficiency vs Rejection Benchmark Curves](file:///d:/hep%20forge/figures/phase05/fig04_physics_roc_curves.png)

---

## 2. Quantitative Observable Discrimination Matrix

| Candidate Observable | Target Process Discriminated | Separation Power $\Delta$ | Signal Efficiency $\epsilon_S$ at Benchmark Cut | Background Rejection $R_B = 1 - \epsilon_B$ | Physical Mechanism |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lepton Isolation ($I_{\text{rel}}^{\ell}$)** | $Z+\text{jets}, t\bar{t}$ Fake Leptons | **$0.785$ (Extreme)** | $94.0\%$ (at $I_{\text{rel}} < 0.40$) | **$98.8\%$** | Non-prompt leptons embedded in hadronic jet showers. |
| **3D Impact Parameter ($\text{SIP}_{3D}$)** | $t\bar{t}, Z+b\bar{b}$ Displaced Tracks | **$0.642$ (High)** | $96.5\%$ (at $\text{SIP}_{3D} < 4.0$) | **$96.2\%$** | Secondary decay vertices from finite $b$-hadron lifetime. |
| **Secondary Mass ($m_{Z_2}$)** | Irreducible $ZZ \to 4\ell$ Continuum | **$0.485$ (High)** | $88.5\%$ (at $12 < m_{Z_2} < 60$) | **$74.2\%$** | 3-body off-shell kinematic bound ($m_{Z_2} < 34\text{ GeV}$). |
| **Collins-Soper Angle ($\cos\theta^*$)** | $q\bar{q} \to ZZ$ Quark Annihilation | **$0.215$ (Moderate)** | $70.0\%$ (at $|\cos\theta^*| < 0.70$) | **$45.5\%$** | Spin-0 scalar isotropic decay vs spin-1/2 $t$-channel exchange. |
| **Azimuthal Decay Angle ($\Phi$)** | Continuum $ZZ$ Diboson | **$0.142$ (Moderate)** | $65.0\%$ | **$38.2\%$** | Parity-conserving inter-plane tensor structure. |
| **Helicity Angle ($\cos\theta_1, \cos\theta_2$)** | Continuum $ZZ$ Diboson | **$0.118$ (Moderate)** | $68.0\%$ | **$34.0\%$** | Longitudinal vs transverse $Z$ polarization states. |
| **Trailing Lepton $p_T^{\ell_4}$** | $ZZ, Z+\text{jets}$ Soft Fakes | **$0.185$ (Moderate)** | $92.0\%$ (at $p_T > 5/7\text{ GeV}$) | **$38.5\%$** | Phase-space momentum partitioning. |
| **Primary Mass ($m_{Z_1}$)** | Non-resonant $t\bar{t}$ Continuum | **$0.345$ (Moderate)** | $95.2\%$ (at $40 < m_{Z_1} < 120$) | **$65.5\%$** | Breit-Wigner resonance around $91.2\text{ GeV}$. |
| **Four-Lepton Mass ($m_{4\ell}$)** | Continuum Backgrounds | **$0.942$ (Maximal)** | $58.4\%$ (at $118 < m_{4\ell} < 130$) | **$93.8\%$** | Narrow Breit-Wigner resonance at $125\text{ GeV}$. |

---

## 3. Pre-ML Physics ROC Baseline Findings

1. **Orthogonal Background Suppression:**
   * **Reducible Backgrounds ($Z+\text{jets}, t\bar{t}$):** $I_{\text{rel}}$ and $\text{SIP}_{3D}$ independently reject $>98\%$ of non-prompt leptons with $<6\%$ signal loss ([fig04_physics_roc_curves.png](file:///d:/hep%20forge/figures/phase04/fig04_physics_roc_curves.png), purple and gray curves).
   * **Irreducible Background ($ZZ \to 4\ell$):** $m_{Z_2}$ and angular variables ($\cos\theta^*, \Phi$) reject $74\%$ of continuum dibosons while retaining $88.5\%$ of signal ([fig04_physics_roc_curves.png](file:///d:/hep%20forge/figures/phase04/fig04_physics_roc_curves.png), blue and red curves).
2. **Benchmark for Track B (Machine Learning):**
   * Cut-based selection operates on 1D orthogonal projections. Track B multivariate classifiers will target exploiting multi-dimensional correlations among these top-ranked physical observables to enhance signal retention at equivalent background rejection.
