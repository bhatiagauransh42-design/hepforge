# 📚 HEPForge Scientific Documentation & Research Index

Welcome to the comprehensive scientific and technical documentation index for **HEPForge**.

HEPForge investigates the golden decay channel of the Standard Model Higgs boson:
$$\text{pp} \to H \to ZZ^{(*)} \to 4\ell \quad (\ell = e, \mu)$$
using $13.91\text{ fb}^{-1}$ of combined 7+8 TeV CERN CMS Open Data ([Record 5501](https://opendata.cern.ch/record/5501), DOI: `10.7483/OPENDATA.CMS.JKB8.D634`).

---

## 🗺️ 1. 17-Phase Research Progression Index

Every phase is thoroughly documented with individual technical notes, final reports, and reproducible Python code:

| Phase | Research Topic & Milestone | Final Report Document | Code Module |
| :--- | :--- | :--- | :--- |
| **Phase 01** | Scientific Question, Blinding Policy & Risk Register | [`docs/research/PHASE_01_FINAL_REPORT.md`](research/PHASE_01_FINAL_REPORT.md) | `src/analysis/` |
| **Phase 02** | Dataset Strategy & CMS Open Data Ingestion | [`docs/research/PHASE_02_FINAL_REPORT.md`](research/PHASE_02_FINAL_REPORT.md) | `src/data/` |
| **Phase 03** | Data Characterization & Quality Audits | [`docs/research/PHASE_03_FINAL_REPORT.md`](research/PHASE_03_FINAL_REPORT.md) | `src/analysis/` |
| **Phase 04** | Particle Flow Reconstruction & Mass Resolutions | [`docs/research/PHASE_04_FINAL_REPORT.md`](research/PHASE_04_FINAL_REPORT.md) | `src/reconstruction/` |
| **Phase 05** | Signal & Background Physics (5D Angular Tensors) | [`docs/research/PHASE_05_FINAL_REPORT.md`](research/PHASE_05_FINAL_REPORT.md) | `src/analysis/` |
| **Phase 06** | Classical Cut-Based Selection Baseline ($A_0$) | [`docs/research/PHASE_06_FINAL_REPORT.md`](research/PHASE_06_FINAL_REPORT.md) | `src/analysis/` |
| **Phase 07** | Classical Statistical Benchmark ($Z = 3.031\sigma$) | [`docs/research/PHASE_07_FINAL_REPORT.md`](research/PHASE_07_FINAL_REPORT.md) | `src/analysis/` |
| **Phase 08** | Leakage-Controlled ML Dataset & Blinding ($D=18$) | [`docs/research/PHASE_08_FINAL_REPORT.md`](research/PHASE_08_FINAL_REPORT.md) | `src/ml/` |
| **Phase 09** | Interpretable Tree-Based Baselines (GBDT, RF) | [`docs/research/PHASE_09_FINAL_REPORT.md`](research/PHASE_09_FINAL_REPORT.md) | `src/ml/` |
| **Phase 10** | Deep Representation Learning (ResNet-MLP) | [`docs/research/PHASE_10_FINAL_REPORT.md`](research/PHASE_10_FINAL_REPORT.md) | `src/deep_learning/` |
| **Phase 11** | Physics-Aware Graph & Set Networks (GNN, DeepSets)| [`docs/research/PHASE_11_FINAL_REPORT.md`](research/PHASE_11_FINAL_REPORT.md) | `src/graph_learning/` |
| **Phase 12** | Systematic Robustness & Adversarial Debiasing | [`docs/research/PHASE_12_FINAL_REPORT.md`](research/PHASE_12_FINAL_REPORT.md) | `src/robustness/` |
| **Phase 13** | ML-Enhanced Continuous 2D Likelihood Profiling | [`docs/research/PHASE_13_FINAL_REPORT.md`](research/PHASE_13_FINAL_REPORT.md) | `src/inference/` |
| **Phase 14** | Multiclass Background Decomposition & In-Situ Cuts| [`docs/research/PHASE_14_FINAL_REPORT.md`](research/PHASE_14_FINAL_REPORT.md) | `src/multiclass/` |
| **Phase 15** | Sim-to-Data Domain Adaptation & Transfer Closure | [`docs/research/PHASE_15_FINAL_REPORT.md`](research/PHASE_15_FINAL_REPORT.md) | `src/domain/` |
| **Phase 16** | Uncertainty, Latent Mahalanobis OOD & CWoLa | [`docs/research/PHASE_16_FINAL_REPORT.md`](research/PHASE_16_FINAL_REPORT.md) | `src/anomaly/` |
| **Phase 17** | Final Synthesis, Publication & Reproduction Suite | [`docs/research/PHASE_17_FINAL_REPORT.md`](research/PHASE_17_FINAL_REPORT.md) | `src/final/` |

---

## 🔬 2. Foundational Research Charters & Audits

* **[Research Charter](research/RESEARCH_CHARTER.md):** Scientific governance, unblinding policy, and threat modeling.
* **[Decision Framework](research/phase01_decision_framework.md):** Quantitative criteria for qualifying physics ML models.
* **[Risk Register](research/phase01_risk_register.md):** Systematic vulnerabilities, detector variations, and mitigation protocols.
* **[Experimental Design](research/phase01_experimental_design.md):** Cross-validation partitioning and leakage controls.

---

## 🏛️ 3. Platform Architecture & Engineering

HEPForge is organized across 4 strictly decoupled layers:

1. **Presentation Layer:** React/Vite web workstation with hardware-accelerated 2D canvas collision displays, interactive SVG/Canvas provenance graphs, and profile likelihood scanners.
2. **Analysis Layer:** Reconstructed 4-lepton candidates, 5D Collins-Soper angular tensors, and mass-blinded ResNet-MLP DANN models.
3. **Provenance Layer:** Bidirectional DAG linking datasets, configurations, models, likelihood profiles, and results.
4. **Execution Layer:** Python automated test suites (`tests/`), end-to-end replay engine (`src/final/phase17_final_synthesis.py`), and machine-readable JSON packages.

---

## 📄 4. Formal Publications & Reports

* **[Publication Manuscript (20 Sections)](../paper/HEPForge_final_manuscript.md)**
* **[18-Slide Research Deck](../presentation/HEPForge_Final_Research_Presentation.md)**
* **[QA & Functionality Audit Report](../QA/FINAL_QA_REPORT.md)**
* **[Final Release Report](../RELEASE/FINAL_RELEASE_REPORT.md)**
