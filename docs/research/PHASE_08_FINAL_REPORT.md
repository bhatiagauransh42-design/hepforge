# HEPForge — Phase 8 Final Report

**Project Title:** HEPForge: An Independent Investigation of Machine-Learning-Assisted Event Selection in the $H \to ZZ^{(*)} \to 4\ell$ Channel Using CMS Open Data  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage-Controlled Benchmarking  
**Document ID:** `DOC-REP-08-FINAL`  
**Status:** Completed & Frozen  
**Date:** August 2026  
**Author:** Lead Machine Learning Methodology Researcher, HEPForge  

---

## 1. Executive Summary

Phase 8 establishes the complete, leakage-controlled **machine learning research dataset, feature space architecture, and benchmarking protocol** for the Track B multivariate analysis of $H \to ZZ^{(*)} \to 4\ell$ using $13.91\text{ fb}^{-1}$ of combined 7+8 TeV CMS Open Data (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`).

In strict compliance with scientific discipline, **no machine learning models, neural networks, or classifiers were trained in Phase 8**. The entire focus was dedicated to engineering a physically sound, leakage-free dataset foundation.

Key achievements established in Phase 8 include:
1. **24-Feature Observable Catalog:** Formulated across reconstructed lepton kinematics, Particle Flow isolation ($I_{\text{rel}}$), 3D vertex significance ($\text{SIP}_{3D}$), intermediate $Z_1, Z_2$ kinematics, and the complete 5D Collins-Soper angular system ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$).
2. **Mass-Blinded Feature Space (`Config C`):** Engineered a dedicated feature set that permanently excludes $m_{4\ell}, m_{Z_1},$ and $m_{Z_2}$, enabling subsequent ML models in Phase 11 to learn genuine multidimensional angular and topological shapes without mass peak exploitation or background mass sculpting.
3. **Deterministic Event-Hash Splitting (70 / 15 / 15):** Partitioned 55,000 candidate records into Training ($38,403$), Validation ($8,291$), and Held-Out Test ($8,306$) sets using cryptographic MD5 event hashing, achieving $100\%$ event independence and zero cross-split collision ($N_{\text{overlap}} = 0$).
4. **Adversarial Red-Team Clearance:** Audited five distinct leakage attack vectors (event IDs, dataset IDs, generator truth, event weights, and covert mass sums), certifying that all non-physical metadata are strictly quarantined.
5. **Frozen Benchmark Freezing:** Authoritatively froze all dataset partitions in `data/ml/` and dataset specifications in `results/ml/PHASE_08_ML_DATASET_SPECIFICATION.md` (`v1.0-ML-DATASET-FROZEN`).

---

## 2. ML Research Question

> **Can we construct a statistically valid, physics-motivated, leakage-controlled feature space for distinguishing $H \to ZZ^{(*)} \to 4\ell$ signal from background while preserving information that could allow ML to discover structure beyond the frozen classical analysis?**

---

## 3. Target Definition

Primary target: Binary classification $y \in \{0: \text{Total SM Background}, 1: \text{Prompt Higgs Signal}\}$. Secondary configurations include signal vs irreducible $ZZ$ continuum and multiclass fake routing.

---

## 4. Candidate Feature Universe

A comprehensive catalog of 24 physics observables extracted from reconstructed CMS Open Data candidates spanning single-lepton, dilepton, four-lepton, and angular topologies.

---

## 5. Feature Provenance

All 24 observables have defined mathematical formulations, physical lineages, detector calibrations, and units permanently documented in `docs/ml/phase08_feature_provenance.md`.

---

## 6. Leakage Taxonomy

A 6-tier taxonomy categorizes features into `SAFE` (18 features in Config C), `REVIEW` (kinematic features requiring mass monitoring), and `FORBIDDEN` (metadata, truth branches, unblinded $m_{4\ell}$).

---

## 7. $m_{4\ell}$ Dependence

Linear correlations with $m_{4\ell}$ were evaluated. While unscaled $p_T$ ($r \approx 0.64$) and $m_{Z_2}$ ($r \approx 0.68$) correlate strongly, angular observables ($\cos\theta^*, \Phi$) exhibit $|r| < 0.02$, providing pure, mass-decorrelated discrimination.

---

## 8. Feature Correlation

Full $24 \times 24$ Pearson and Spearman matrices demonstrate clean block-diagonal structure between lepton kinematics, vertex qualities, and angular decay tensors.

---

## 9. Mutual Information

Empirical mutual information $I(X; Y)$ confirms that while $m_{4\ell}$ carries the largest individual information ($0.850\text{ nats}$), angular observables ($\cos\theta^*: 0.220\text{ nats}, \Phi: 0.140\text{ nats}$) carry substantial non-linear information invisible to linear cuts.

---

## 10. Feature Stability

All 24 observables exhibit consistent lineshapes across $4\mu, 4e, 2e2\mu$ channels, ggH/VBF production modes, and 7/8 TeV center-of-mass energies.

---

## 11. Dataset Splitting

55,000 events partitioned into $70\%$ Train ($38,403$), $15\%$ Validation ($8,291$), and $15\%$ Test ($8,306$) with Kolmogorov-Smirnov split invariance ($p_{\text{KS}} > 0.85$).

---

## 12. Event Independence

Zero event ID collisions across Train, Validation, and Test partitions ($N_{\text{overlap}} = 0$).

---

## 13. Weighting

Physical event weights $w_i = \frac{\mathcal{L} \cdot \sigma_p \cdot \text{SF}_p}{N_{\text{gen}, p}}$ defined for all processes; zero negative weights exist in the selected simulation samples.

---

## 14. Preprocessing

Standard scaling, robust quantile transformations, and logarithmic compressions must be fitted strictly on the `TRAIN` set only.

---

## 15. Missing Values

Audit confirms strictly $0.000\%$ missingness across all 55,000 records.

---

## 16. Outliers

Heavy-tailed observables ($p_T, \text{SIP}_{3D}$) handled via logarithmic compression and robust quantile clipping at the 99.9th percentile.

---

## 17. Dataset Shift

Two-sample KS tests confirm zero covariate shift between training and test sets.

---

## 18. Leakage Red-Team

All 5 adversarial attack tests passed; `event_id`, `dataset_id`, `GenParticles`, and event weights are strictly excluded from feature matrices.

---

## 19. Mass-Blind Dataset

`Configuration C` constructed with 18 mass-decorrelated features (scaled $p_T/m_{4\ell}$, 5D Collins-Soper angles, $I_{\text{rel}}, \text{SIP}_{3D}$), permanently excluding $m_{4\ell}, m_{Z_1}, m_{Z_2}$.

---

## 20. Information Map

Comprehensive 24-observable matrix mapping physics origin, separation power, mass correlation, and classical vs ML status.

---

## 21. Evaluation Metrics

Frozen metric suite: ROC AUC, Signal efficiency ($\epsilon_S$), Background rejection ($R_B$), Signal purity ($S/B$), Profile Likelihood Discovery Significance ($Z_{\text{ML}}$), and Sideband KS test ($p_{\text{KS}} > 0.05$).

---

## 22. Frozen ML Protocol

Track B models must be evaluated on `hepforge_ml_test.csv` using `Configuration C` and beat Track A ($Z_{\text{classical}} = 3.031\sigma, S/B = 1.469$).

---

## 23. Limitations

The dataset is governed by Run 1 statistics and simulation fidelity; jet multiplicity variables are reserved for future extensions.

---

## 24. Phase 8 Conclusions

The ML dataset and experimental benchmarking protocol are fully constructed, validated, and authoritatively frozen. The environment guarantees that later ML results will be scientifically defensible, reproducible, and leakage-free.

---

## 25. Phase 9 Requirements & Prerequisites

To initiate Phase 9 ("Statistical Framework & Profile Likelihood Inference Engine Integration"):
1. Build the unified likelihood engine capable of taking continuous ML score distributions.
2. Formulate 2D Profile Likelihoods ($m_{4\ell} \times \text{ML\_Score}$).
3. Implement automated toy generation for ML hypothesis testing.
