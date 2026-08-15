# HEPForge Phase 2 — Final Dataset Selection & Strategy

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-STRAT`  
**Status:** Approved Master Data Strategy  
**Scope:** CMS Open Data Ingestion, Benchmark Selection & Computational Execution  

---

## 1. Candidate Strategy Comparison

To establish an optimal balance between scientific rigor, feature richness for machine learning, computational efficiency, and full reproducibility, three overarching data strategies were formulated and evaluated:

```
+---------------------------------------------------------------------------------------------------+
| STRATEGY A: FULL AOD SUITE                                                                        |
|  - Process raw 30 TB CMS AODs in legacy CMSSW 5.3.32 VM clusters.                                 |
|  - Pros: Unbounded detector flexibility.                                                          |
|  - Cons: Prohibitive computational cost, slow development, legacy software fragility.             |
+---------------------------------------------------------------------------------------------------+
                                                  vs
+---------------------------------------------------------------------------------------------------+
| STRATEGY B: STANDARDIZED RESEARCH TIER (DOI: 10.7483/OPENDATA.CMS.JKB8.D634) [RECOMMENDED]       |
|  - Official CMS 2011-2012 4-Lepton analysis rootfile collection (24 data/MC files, 2.5 GB).       |
|  - Pros: Full physical observables (kinematics, PF isolation, SIP3D, angles), official event      |
|          weights, high speed, standalone Python/ROOT ecosystem, 100% reproducible on laptops.      |
|  - Cons: Pre-skimmed to >=4 loose leptons; cannot analyze 0-lepton Higgs channels.               |
+---------------------------------------------------------------------------------------------------+
                                                  vs
+---------------------------------------------------------------------------------------------------+
| STRATEGY C: REDUCED EDUCATIONAL CSV / TOY DATA                                                    |
|  - Simplified flat tables (<50 MB).                                                               |
|  - Pros: Instant download.                                                                        |
|  - Cons: Stripped background MC, absent isolation/angles, severe pre-selection bias, invalid.     |
+---------------------------------------------------------------------------------------------------+
```

### Comprehensive Multi-Criteria Comparison

| Dimension | Strategy A: Full AOD Suite | Strategy B: Standardized Research Tier (DOI `...JKB8.D634`) | Strategy C: Educational CSVs |
| :--- | :--- | :--- | :--- |
| **Scientific Strength** | $\star\star\star\star\star$ (Full raw data) | $\star\star\star\star\star$ (Authoritative CMS calibration) | $\star\star$ (Toy / Pedagogical) |
| **Computational Cost** | Very High ($>30\text{ TB}$, Grid / VM) | **Optimal ($\approx 2.5\text{ GB}$, local memory)** | Trivial ($< 50\text{ MB}$) |
| **Reproducibility** | Low (Complex VM / CVMFS stack) | **Maximum (Portable standard ROOT/Python)** | High (but invalid physics) |
| **ML Feature Richness** | High (Requires custom extractors) | **Optimal (Granular isolation, angles, SIP)** | Poor (Minimal kinematics only) |
| **Statistical Power** | Full $\approx 11.6\text{ fb}^{-1}$ | **Full $\approx 11.6\text{ fb}^{-1}$ certified luminosity** | Arbitrary / Unscaled |
| **Systematics Capability** | Full shape morphing | **Full parameterized profile likelihood** | None |
| **Development Velocity** | Months of pipeline engineering | **Immediate scientific investigation** | Immediate (but unusable) |

---

## 2. Selected Data Strategy: Formal Recommendation

HEPForge formally adopts **Strategy B: Standardized Research Tier (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`)** as the official data strategy for the project.

### Explicit Answers to Strategic Justification Questions:

#### 1. Why this dataset?
* **Physics Granularity:** It provides complete 4-momenta for all four leptons, Particle Flow relative isolation ($I_{\text{rel}}^{\ell}$), 3D impact parameter significance ($\text{SIP}_{3D}^{\ell}$), invariant masses of reconstructed $Z_1, Z_2, 4\ell$ systems, and all 5 Collins-Soper helicity decay angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$).
* **Complete Signal & Background Ecosystem:** Includes primary collision data ($5.3\text{ fb}^{-1}$ at $7\text{ TeV}$ and $11.6\text{ fb}^{-1}$ at $8\text{ TeV}$), SM Higgs signal ($m_H=125\text{ GeV}$), irreducible continuum $ZZ \to 4\ell$ ($4\mu, 4e, 2e2\mu$), and dominant reducible backgrounds ($Z+\text{jets}, t\bar{t}, WZ$).
* **Exact Cross-Section Weights:** Every simulated event contains the true generator cross-section scale weight, enabling unbinned and binned profile likelihood fitting.

#### 2. Why not the alternatives?
* **Strategy A (Raw AODs):** Requires downloading $>30\text{ TB}$ of data and maintaining legacy `CMSSW_5_3_32` virtual machines. Because the official CMS analyzer `demoanalyzer_cfg_level3data.py` has already performed the exact hit-to-track-to-lepton reconstruction from these AODs without applying restrictive kinematic cuts, reprocessing the AODs would consume weeks of compute time without producing a single additional discriminating variable.
* **Strategy C (Educational CSVs):** Discards reducible backgrounds, removes isolation and impact parameter variables, and pre-applies tight rectangular cuts, making a comparative ML-versus-classical study mathematically impossible.

#### 3. What scientific capabilities does it provide?
* Allows exact implementation and optimization of both **Track A (Classical Cut-Based Selection)** and **Track B (Machine-Learning-Assisted Multivariate Selection)**.
* Enables feature importance analysis, SHAP attribution, and systematic uncertainty evaluation in the profile likelihood framework.

#### 4. What does it prevent us from studying?
* It prevents studying events with fewer than 4 reconstructed leptons (e.g. $H \to WW^* \to 2\ell 2\nu$ or $H \to \gamma\gamma$).
* It restricts custom re-clustering of particle flow isolation cones beyond the standard $\Delta R = 0.4$ cone.

#### 5. What computational resources does it require?
* A standard modern personal workstation / laptop with $\ge 8\text{ GB}$ RAM and $\ge 10\text{ GB}$ free disk space. Execution runs in pure Python 3 / ROOT in seconds.

#### 6. What compromises are being made?
* Relying on pre-reconstructed lepton collections produced by the official CMS analyzer rather than implementing custom track-building algorithms from raw silicon tracker clusters.

#### 7. How will those compromises affect the research question?
* **Zero negative impact.** Because both Track A and Track B operate on the exact same reconstructed lepton collections, the comparative assessment ($\Delta \mathcal{S} = \mathcal{S}_{\text{ML}} - \mathcal{S}_{\text{Classical}}$) is completely controlled and unaffected by upstream tracking choices.

---

## 3. Data Strategy Action Plan for Phase 3

In Phase 3 ("Dataset Investigation & Ingestion Pipeline"), the following actions will be executed:
1. Ingest metadata and manifest for the 24 ROOT files under DOI `10.7483/OPENDATA.CMS.JKB8.D634`.
2. Inspect schema, branch types, event counts, and cross-section scale weights using `uproot` / `awkward-array`.
3. Verify data integrity and confirm absence of missing branches.
