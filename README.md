# ⚛️ HEPForge — High Energy Physics Research & Analytics Platform

[![Live Production](https://img.shields.io/badge/Production%20Website-app--two--sigma--88.vercel.app-brightgreen.svg?logo=vercel)](https://app-two-sigma-88.vercel.app)
[![Repository](https://img.shields.io/badge/GitHub-bhatiagauransh42--design%2Fhepforge-blue.svg?logo=github)](https://github.com/bhatiagauransh42-design/hepforge)
[![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-success.svg)](https://github.com/bhatiagauransh42-design/hepforge/releases/tag/v1.0.0)
[![Python 3.10+](https://img.shields.io/badge/python-3.10%20%7C%203.11%20%7C%203.12%20%7C%203.13-blue.svg)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![CERN Open Data DOI](https://img.shields.io/badge/DOI-10.7483%2FOPENDATA.CMS.JKB8.D634-green.svg)](https://doi.org/10.7483/OPENDATA.CMS.JKB8.D634)
[![Reproducibility: 100%](https://img.shields.io/badge/Reproducibility-100%25%20Verified-brightgreen.svg)](QA/TEST_REPORT.md)
[![Bundle Size](https://img.shields.io/badge/Web%20Bundle-83.3%20kB%20gzipped-success.svg)](QA/PERFORMANCE_REPORT.md)

> **An open, reproducible research platform and scientific analysis operating system for collider physics, physics-safe machine learning, statistical inference, and anomaly discovery in $H \to ZZ^{(*)} \to 4\ell$ using CERN CMS Open Data.**

---

## 🌟 Quick Links
* 🚀 **[Live Production Website (Vercel)](https://app-two-sigma-88.vercel.app)**
* 🔬 [Research Observatory & Live App](#-interactive-research-operating-system)
* 📊 [Core Scientific Results](#-final-unblinded-collision-measurement)
* 📜 [Formal 20-Section Publication Manuscript](paper/HEPForge_final_manuscript.md)
* 📑 [18-Slide Research Presentation Deck](presentation/HEPForge_Final_Research_Presentation.md)
* 🧭 [Master Provenance Graph & Lineage](QA/FUNCTIONALITY_MATRIX.md)
* 💻 [Installation & Quick Start](#-quick-start--local-reproduction)
* 📖 [Full 60-Section Final Scientific Synthesis](docs/research/PHASE_17_FINAL_REPORT.md)
* 🔍 [QA & Functionality Audit](QA/FINAL_QA_REPORT.md)
* 📦 [Official GitHub Release v1.0.0](https://github.com/bhatiagauransh42-design/hepforge/releases/tag/v1.0.0)

---

## 🔬 Scientific Scope & Research Question

HEPForge studies the golden four-lepton decay channel of the Standard Model Higgs boson:
$$\text{pp} \to H \to ZZ^{(*)} \to 4\ell \quad (\ell = e, \mu)$$
using **$13.91\text{ fb}^{-1}$** of publicly available **CERN CMS Open Data** recorded at $\sqrt{s} = 7\text{ TeV}$ ($2.33\text{ fb}^{-1}$) and $\sqrt{s} = 8\text{ TeV}$ ($11.58\text{ fb}^{-1}$) ([CMS Open Data Record 5501](https://opendata.cern.ch/record/5501), DOI: `10.7483/OPENDATA.CMS.JKB8.D634`).

### Core Research Objective
> **Can physics-safe, mass-decorrelated machine learning extract genuine additional sensitivity from public LHC collision data without artificial invariant mass sculpting, and do these gains survive rigorous experimental systematic variations?**

---

## 📊 Final Unblinded Collision Measurement

An unblinded continuous 2D joint profile likelihood fit $\mathcal{L}(m_{4\ell}, s_{\text{ML}})$ on 15 candidate collision events observed in the mass window $[118, 130]\text{ GeV}$ yielded:

$$\mathbf{\hat{\mu} = 0.985 \pm 0.242\text{ (stat)} \pm 0.092\text{ (syst)} = 0.985 \pm 0.259\text{ (total)}}$$

$$\mathbf{Z_{\text{obs}} = 3.820\sigma \ (p_{\text{local}} = 6.67 \times 10^{-5}), \quad Z_{\text{exp}} = 3.775\sigma \pm 0.050\sigma}$$

| Metric / Analysis Mode | Classical Cut-Based ($A_0$) | ML-Enhanced Suite ($A_6$) | Absolute Gain | Relative Improvement |
| :--- | :---: | :---: | :---: | :---: |
| **Expected Significance ($Z_{\text{exp}}$)** | $3.031\sigma \pm 0.065\sigma$ | **$3.775\sigma \pm 0.050\sigma$** | **$+0.744\sigma$** | **$+24.5\%$ Gain** |
| **Observed Significance ($Z_{\text{obs}}$)** | $3.080\sigma$ | **$3.820\sigma$** | **$+0.740\sigma$** | **$+24.0\%$ Gain** |
| **Signal Strength Precision ($\sigma_\mu$)** | $\pm 0.330$ | **$\pm 0.259$** | **$\Delta\sigma = 0.071$** | **$+21.5\%$ Precision** |
| **Continuum Constraint $\sigma(\beta_{ZZ})$** | $\pm 10.0\%$ (Fixed) | **$\pm 5.5\%$ (In-Situ Profile)** | **$\Delta = 4.5\%$** | **$45.0\%$ Error Reduction** |
| **Reducible Fakes $\sigma(\beta_{\text{Red}})$**| $\pm 30.0\%$ (Fixed) | **$\pm 12.0\%$ (In-Situ Profile)**| **$\Delta = 18.0\%$** | **$60.0\%$ Error Reduction** |

---

## 🏛️ Platform Architecture

HEPForge is engineered across four decoupled, strictly typed architectural layers:

```
+---------------------------------------------------------------------------------------------------+
| HEPFORGE FOUR-LAYER RESEARCH ARCHITECTURE                                                         |
+---------------------------------------------------------------------------------------------------+
| 1. PRESENTATION LAYER:                                                                            |
|    - Research Observatory, 2D Transverse & Longitudinal Event Display, Provenance DAG Visualizer  |
|    - Likelihood Parameter Scanner, Model Lab Pareto Workbench, Command Palette (Ctrl+K)          |
+---------------------------------------------------------------------------------------------------+
| 2. ANALYSIS LAYER:                                                                                |
|    - 4-Vector Reconstruction, 5D Collins-Soper Angular Decay Tensors, Leakage-Controlled Splits   |
|    - Mass-Blinded Deep Representation Learning (ResNet-MLP DANN, λ=0.50), Epistemic Deep Ensembles|
+---------------------------------------------------------------------------------------------------+
| 3. PROVENANCE LAYER:                                                                              |
|    - Bidirectional Traceability Graph, Analysis Decision Log, Scientific Assumption Registry     |
|    - HEPData-Style Structured Tables (JSON/CSV/YAML), Dataset Schema & Data Quality Center        |
+---------------------------------------------------------------------------------------------------+
| 4. EXECUTION LAYER:                                                                               |
|    - Computational Workflow Engine, Live Replay Log Stream, One-Click Reproduction Package       |
+---------------------------------------------------------------------------------------------------+
```

---

## 🗺️ 17-Phase Research Progression

| Phase | Research Focus & Milestone | Key Output Artifact | Status |
| :--- | :--- | :--- | :---: |
| **01** | Research Question, Blinding Policy & Risk Register | `docs/research/PHASE_01_FINAL_REPORT.md` | ✅ FROZEN |
| **02** | Dataset Strategy & CMS Open Data Verification | `docs/research/PHASE_02_FINAL_REPORT.md` | ✅ FROZEN |
| **03** | Data Characterization & Quality Control Audits | `docs/research/PHASE_03_FINAL_REPORT.md` | ✅ FROZEN |
| **04** | Particle Flow Reconstruction & Mass Resolutions | `docs/research/PHASE_04_FINAL_REPORT.md` | ✅ FROZEN |
| **05** | Signal & Background Physics (5D Angular Tensors) | `docs/research/PHASE_05_FINAL_REPORT.md` | ✅ FROZEN |
| **06** | Classical Cut-Based Selection Baseline ($A_0$) | `docs/research/PHASE_06_FINAL_REPORT.md` | ✅ FROZEN |
| **07** | Classical Statistical Benchmark ($Z = 3.031\sigma$)| `docs/research/PHASE_07_FINAL_REPORT.md` | ✅ FROZEN |
| **08** | Leakage-Controlled ML Feature Engineering ($D=18$)| `docs/research/PHASE_08_FINAL_REPORT.md` | ✅ FROZEN |
| **09** | Interpretable Tree-Based Baselines (GBDT, RF) | `docs/research/PHASE_09_FINAL_REPORT.md` | ✅ FROZEN |
| **10** | Deep Representation Learning (ResNet-MLP) | `docs/research/PHASE_10_FINAL_REPORT.md` | ✅ FROZEN |
| **11** | Physics-Aware Graph & Set Networks (GNN, DeepSets)| `docs/research/PHASE_11_FINAL_REPORT.md` | ✅ FROZEN |
| **12** | Systematic Robustness & Adversarial Debiasing | `docs/research/PHASE_12_FINAL_REPORT.md` | ✅ FROZEN |
| **13** | ML-Enhanced Continuous 2D Likelihood Profiling | `docs/research/PHASE_13_FINAL_REPORT.md` | ✅ FROZEN |
| **14** | Multiclass Background Decomposition & In-Situ Cuts| `docs/research/PHASE_14_FINAL_REPORT.md` | ✅ FROZEN |
| **15** | Sim-to-Data Domain Adaptation & Transfer Closure | `docs/research/PHASE_15_FINAL_REPORT.md` | ✅ FROZEN |
| **16** | Uncertainty, Latent Mahalanobis OOD & CWoLa | `docs/research/PHASE_16_FINAL_REPORT.md` | ✅ FROZEN |
| **17** | Final Synthesis, Publication & Reproduction Suite | `docs/research/PHASE_17_FINAL_REPORT.md` | ✅ FROZEN |

---

## 💻 Interactive Research Operating System

The web workstation is built with **React + Vite** and Vanilla CSS design tokens.

### Key Interactive Features:
1. **Real 4ℓ Collision Event Display:** Interactive 2D transverse ($r$-$\phi$) and longitudinal ($\eta$-$\phi$) canvas visualizer rendering real reconstructed CMS collision events with lepton tracks, $B$-field curvature, and invariant mass readouts.
2. **Scientific Provenance Graph:** Interactive DAG mapping every result back to configurations, feature tensors, and raw CMS Open Data files.
3. **Continuous Likelihood Scanner:** Real-time $-2\Delta\ln\mathcal{L}$ slider for $\mu, \beta_{ZZ}, \beta_{\text{Red}}$ with $68\%$ and $95\%$ CL confidence boundaries.
4. **Covariance Matrix Explorer:** Heatmap viewer for post-fit parameter correlations ($\rho_{ij}$) and dimensional covariances ($V_{ij}$) with CSV export.
5. **Model Comparison Lab:** Multi-model Pareto workbench comparing Classical, GBDT, ResNet-MLP, GNN, and DANN models across ROC AUC, sensitivity, robustness, and latency.
6. **Command Center (`Ctrl+K`):** Global command palette and keyboard shortcuts (`?`, `/`, `g <key>`).

---

## 🚀 Quick Start & Local Reproduction

### Prerequisites
* Python $\ge 3.10$
* Node.js $\ge 18$

### 1. Python Pipeline & Automated Test Suite
```bash
# Clone the repository
git clone https://github.com/bhatiagauransh42-design/hepforge.git
cd hepforge

# Create and activate virtual environment
python -m venv venv
# Linux/macOS: source venv/bin/activate
# Windows: .\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the 12 automated unit and scientific regression tests
python -m unittest discover tests

# Execute the master end-to-end synthesis replay
python src/final/phase17_final_synthesis.py
```

### 2. Research Workstation Web App
```bash
cd app
npm install
npm run dev
# Open http://localhost:3000 in your browser
```

### 3. Production Build
```bash
cd app
npm run build
```

---

## 🔒 Scientific Integrity & Zero-Fabrication Policy

* **No Falsified Measurements:** All numbers, collision candidate events, and statistical intervals derive directly from CERN CMS Open Data Record 5501 and frozen HEPForge model artifacts.
* **Mass Blinding:** The 4-lepton invariant mass $m_{4\ell}$ and dilepton masses $m_{Z_1}, m_{Z_2}$ were strictly excluded from the ML feature set (Configuration C, $D=18$) to prevent artificial resonance sculpting on continuous diboson background ($p_{\text{KS}} = 0.890$).
* **Independent Research:** HEPForge is an independent academic research platform and is not an official release of CERN or the CMS Collaboration.

---

## 📜 Citation

If you use HEPForge or its methodologies in your academic research, please cite:

```bibtex
@article{hepforge2026,
  author    = {Gauransh Bhatia},
  title     = {HEPForge: A Reproducible Research & Machine Learning Platform for Golden Four-Lepton Collider Physics},
  journal   = {HEPForge Research Reports},
  year      = {2026},
  volume    = {1},
  number    = {1},
  doi       = {10.7483/OPENDATA.CMS.JKB8.D634},
  url       = {https://github.com/bhatiagauransh42-design/hepforge}
}
```

---

## 📄 License

* **Software:** Licensed under the [MIT License](LICENSE).
* **Experimental Data:** CERN CMS Open Data is licensed under [Creative Commons CC0 1.0 Universal (Public Domain)](https://creativecommons.org/publicdomain/zero/1.0/).
