# HEPForge Phase 10 — Counterfactual Physics Perturbations & Response Audits

**Project Name:** HEPForge  
**Phase:** 10 — Deep Representation Learning & Advanced Neural Models  
**Document ID:** `DOC-DL-10-COUNT`  
**Status:** Completed & Empirically Measured  
**Scope:** Continuous Variable Perturbations ($x_i \pm \delta$), Response Derivatives $\Delta f$ & Physical Sensibility  

---

## 1. Counterfactual Perturbation Methodology

To verify that the neural network's internal mapping behaves monotonically and continuously according to physical laws, candidate events were perturbed along individual observable axes over a range $[-3\sigma, +3\sigma]$:

![Counterfactual Response Curves](file:///d:/hep%20forge/figures/phase10/fig09_counterfactual_response_curves.png)

---

## 2. Response Analysis Across Key Physical Observables

1. **Lepton Isolation ($I_{\text{rel}}^{\ell_1}$):**
   * Response: Output signal score decreases monotonically as $I_{\text{rel}}^{\ell_1}$ increases ($P(y=1)$ falls from $0.90$ at $I_{\text{rel}} \to 0$ to $<0.10$ at $I_{\text{rel}} > 0.40$).
   * Verdict: Physically correct (prompt signal leptons must be isolated).
2. **Impact Parameter Significance ($\text{SIP}_{3D}^{\ell_1}$):**
   * Response: Output signal score falls sharply for displaced vertices ($\text{SIP}_{3D} > 3.0$).
   * Verdict: Physically correct (Higgs decays are prompt, rejecting long-lived $B$-hadrons).
3. **Polar Production Angle ($\cos\theta^*$):**
   * Response: Signal probability is symmetric around $\cos\theta^* = 0$ (isotropic decay) and drops symmetrically towards forward beam directions $|\cos\theta^*| \to 1$.
   * Verdict: Physically correct (scalar $J^P = 0^+$ decay vs forward $t$-channel quark exchange).

---

## 3. Absence of Adversarial Discontinuities

Continuous sweeps reveal smooth sigmoidal and trigonometric trajectories with zero discontinuous step-jumps or non-physical gradient flips, confirming robust neural behavior.
