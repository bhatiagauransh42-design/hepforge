# HEPForge Phase 8 — Leakage Taxonomy & Feature Safety Classification

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-LEAK`  
**Status:** Completed / Rules Enforced  
**Scope:** 6-Tier Leakage Taxonomy, Safety Tier Definitions (`SAFE`, `REVIEW`, `FORBIDDEN`) & Enforcement  

---

## 1. Six-Tier Leakage Taxonomy

```
+---------------------------------------------------------------------------------------------------+
| HEPFORGE LEAKAGE TAXONOMY                                                                         |
+------+----------------------------+---------------------------------------------------------------+
| Tier | Leakage Category           | Description & Risk Profile                                    |
+------+----------------------------+---------------------------------------------------------------+
| A    | Direct Target Leakage      | Target labels (y), truth Monte Carlo flags.                   |
| B    | Dataset / Sample Leakage   | File names, dataset IDs, run numbers, event IDs.             |
| C    | Future-Information Leakage | Quantities computed from unblinded post-fit test data.        |
| D    | Selection Leakage          | Preprocessing parameters fitted across test/validation sets.  |
| E    | Mass Leakage               | m4l or trivial arithmetic transforms that sculpt mass bumps.  |
| F    | Truth / Gen Leakage        | Generator particles (GenParticles) and unphysical truth info. |
+------+----------------------------+---------------------------------------------------------------+
```

---

## 2. Safety Tier Definitions

* **`SAFE` (Unrestricted ML Use):** Reconstructed observables that are fully available in collision data, have no direct connection to sample identifiers, and exhibit low linear correlation with $m_{4\ell}$ ($|r| < 0.15$) or are dimensionless angular/isolation variables (e.g., $I_{\text{rel}}, \text{SIP}_{3D}, \cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1, \eta_i, \phi_i$).
* **`REVIEW` (Conditional ML Use with Monitoring):** Observables that carry moderate kinematic correlation with $m_{4\ell}$ ($0.15 \le |r| < 0.70$) but represent physical kinematic properties (e.g., unscaled lepton $p_T$, $m_{Z_2}, p_T^{4\ell}$). These may be used in `Config A/B` but must be scaled or monitored for mass sculpting.
* **`FORBIDDEN` (Strictly Quarantined):** Direct event identifiers (`event_id`, `dataset_id`), generator truth (`GenParticles`), event weights (`weight`), target labels ($y$), and unblinded $m_{4\ell}$ in mass-blinded configurations (`Config C`). Any pipeline attempting to ingest a `FORBIDDEN` variable is automatically aborted.
