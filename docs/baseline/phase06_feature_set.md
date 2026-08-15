# HEPForge Phase 6 — Baseline Feature Set & Tripartite Information Partition

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-FEAT`  
**Status:** Completed / Baseline Frozen  
**Scope:** Tripartite Feature Partitioning (`BASELINE`, `INVESTIGATED`, `RESERVED FOR ML`) & Justifications  

---

## 1. Tripartite Information Architecture

To maintain strict scientific boundaries between the classical control analysis (Track A) and the upcoming machine learning investigation (Track B), all available reconstructed observables are formally partitioned into three disjoint sets:

```
+---------------------------------------------------------------------------------------------------+
| 1. BASELINE: Rectangular cut observables forming the frozen Track A control benchmark.            |
| 2. INVESTIGATED: Observables studied in baseline design but excluded to prevent over-constraining.|
| 3. RESERVED FOR ML: Advanced observables intentionally withheld to test Track B ML hypotheses.    |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Comprehensive Tripartite Feature Matrix

| Feature Category | Variable Name | Mathematical Definition | Role in Classical Track A | Role in ML Track B | Scientific Justification for Classification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`BASELINE`** | $p_T^{\ell_1}, p_T^{\ell_2}, p_T^{\ell_3}, p_T^{\ell_4}$ | Transverse momenta of sorted leptons | Cuts: $>20, 10, 5/7\text{ GeV}$ | Used as mass-scaled ratios ($p_T/m_{4\ell}$) | Essential for online trigger matching and basic acceptance. |
| **`BASELINE`** | $\eta^{\ell_1..\ell_4}$ | Pseudorapidities | Cuts: $|\eta| < 2.4/2.5$ | Implicit in acceptance | Geometrical tracker and calorimeter fiducial boundaries. |
| **`BASELINE`** | $I_{\text{rel}}^{\ell_1..\ell_4}$ | Particle Flow relative isolation | Cut: $I_{\text{rel}} < 0.40$ | Continuous feature array | Principal discriminant against non-prompt hadronic jet fakes. |
| **`BASELINE`** | $\text{SIP}_{3D}^{\ell_1..\ell_4}$ | 3D impact parameter significance | Cut: $\text{SIP}_{3D} < 4.0$ | Continuous feature array | Principal discriminant against displaced $b$-hadron decays. |
| **`BASELINE`** | $m_{Z_1}$ | On-shell pair invariant mass | Cut: $40 < m_{Z_1} < 120\text{ GeV}$ | Conditionally monitored | Captures primary on-shell $Z$ resonance while eliminating $t\bar{t}$. |
| **`BASELINE`** | $m_{Z_2}$ | Secondary pair invariant mass | Cut: $12 < m_{Z_2} < 120\text{ GeV}$ | Conditionally decorrelated | Captures off-shell $Z^*$ decay threshold. |
| **`BASELINE`** | $m_{\ell\ell}^{\text{OSSF}}$ | All 6 cross-pair masses | Cut: $m_{\ell\ell} > 4.0\text{ GeV}$ | Implicit veto | Vetoes low-mass QCD resonances ($J/\psi, \Upsilon$) and conversions. |
| **`BASELINE`** | $m_{4\ell}$ | Four-lepton invariant mass | Cut: $118 < m_{4\ell} < 130\text{ GeV}$| **Quarantined from ML** | Resonant signal extraction window; continuous fit observable. |
| **`INVESTIGATED`** | $p_T^{4\ell}$ | Four-lepton transverse boost | Not cut (smooth spectrum) | Feature candidate | Probes initial-state gluon recoil; excluded from cuts to avoid ISR bias. |
| **`INVESTIGATED`** | $y_{4\ell}$ | Four-lepton rapidity | Not cut | Feature candidate | Longitudinal boost; uniform across central acceptance. |
| **`INVESTIGATED`** | $\Delta R(\ell_i, \ell_j)$ | Constituent angular spacing | Subsumed by isolation | Feature candidate | Already enforced by isolation and tracking hit reconstruction. |
| **`RESERVED FOR ML`**| $\cos\theta^*$ | Collins-Soper production angle | **Withheld from Baseline** | Core Angular Feature | Pure spin-0 vs spin-1/2 angular discriminant. Zero mass sculpting. |
| **`RESERVED FOR ML`**| $\Phi$ | Azimuthal inter-plane angle | **Withheld from Baseline** | Core Angular Feature | Probes parity-conserving tensor structure of Higgs decay. |
| **`RESERVED FOR ML`**| $\cos\theta_1, \cos\theta_2$ | Rest-frame helicity angles | **Withheld from Baseline** | Core Angular Feature | Probes longitudinal vs transverse gauge boson polarization. |
| **`RESERVED FOR ML`**| $\Phi_1$ | Azimuthal production angle | **Withheld from Baseline** | Core Angular Feature | Probes initial-state production plane alignment. |
| **`RESERVED FOR ML`**| `channel` | Category flag ($4\mu, 4e, 2e2\mu$)| Treated via sub-analyses | Conditioning Input | Enables ML models to adapt to channel-specific mass resolutions. |

---

## 3. Preservation of Classical Strength

The variables allocated to `BASELINE` capture $100\%$ of standard published CMS Run 1 cut-based selection power. None of the baseline cuts were artificially relaxed or weakened, ensuring that Track A serves as an authentic, high-performance control standard.
