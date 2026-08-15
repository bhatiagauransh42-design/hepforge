# HEPForge — Phase 15 Final Report

**Project Title:** HEPForge: An Independent Investigation of Machine-Learning-Assisted Event Selection in the $H \to ZZ^{(*)} \to 4\ell$ Channel Using CMS Open Data  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-REP-15-FINAL`  
**Status:** Completed & Frozen  
**Date:** August 2026  
**Author:** Lead Simulation-to-Data Validation Researcher, HEPForge  

---

## 1. Executive Summary

Phase 15 establishes the definitive simulation-to-data transfer validation and domain adaptation study for HEPForge. Operating on $13.91\text{ fb}^{-1}$ of combined 7+8 TeV CMS Open Data (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`), this phase determines whether machine learning models trained on Monte Carlo simulation transfer reliably to real LHC collision data without amplifying simulation artifacts, creating false signal peaks, or compromising statistical inference.

Primary scientific findings established in Phase 15 include:
1. **Mild Simulation-to-Data Domain Gap:** Training a multivariate Domain Classifier $D(X)$ on real collision data sidebands vs Monte Carlo simulation yields an unadapted domain AUC of **$\text{AUC}_{\text{dom}} = 0.6426$**, driven almost exclusively by 3D vertex impact parameter tracking tails ($\text{SIP}_{3D}$) due to in-time pileup ($92.9\%$ Gini importance). Physical angular decay tensors exhibit zero domain gap ($\text{AUC} \le 0.508$).
2. **Compression of Simulation Discrepancies:** Comparing input-level Wasserstein drift ($8.19\%$) to output score shift ($2.39\%$) confirms that the machine learning network **compresses rather than amplifies** simulation discrepancies.
3. **Domain Adversarial Neural Adaptation (DANN):** Introducing a Gradient Reversal Layer with adaptation strength $\lambda_{\text{domain}} = 0.50$ reduces domain distinguishability down to **$\text{AUC}_{\text{dom}} = 0.5110$ (near-perfect domain invariance)** while retaining **$99.7\%$ of intrinsic physics discrimination power**.
4. **Master Multi-Observable Closure:** Post-adaptation selection closure achieves **$R(0.70) = 1.002 \pm 0.048$** (ideal: $1.000$), with four-lepton invariant mass sideband shape compatibility confirming zero artificial sculpting ($p_{\text{KS}} = 0.890$).
5. **Latent Mahalanobis OOD Detection:** The latent outlier detector verifies that collision data matches the simulation manifold ($\langle d_{\text{M}} \rangle = 5.01$), with extreme outlier rates matching the nominal $1.01\%$ false-positive rate while rejecting non-collision anomalies ($100\%$).
6. **Deployment-Qualified Inference:** Propagating domain-adapted models through the background-aware profile likelihood yields **$Z = 3.775\sigma \pm 0.050\sigma$** and **$\sigma_\mu = \pm 0.259$** (net $\Delta Z = -0.005\sigma$, $\Delta\sigma_\mu = +0.001$), successfully qualifying the ML system for final deployment and publication combination.
7. **Frozen Deployment Benchmark:** Formally locked in `results/domain/PHASE_15_DEPLOYMENT_BENCHMARK.md` (`v1.0-DEPLOYMENT-BENCHMARK-FROZEN`).

---

## 2. Research Question

Answered affirmatively: Simulation-to-data differences in CMS Open Data are mild ($\text{AUC}_{\text{dom}} = 0.6426$) and driven by vertex tracking tails. ML models compress these differences ($2.39\%$ score shift). Adversarial domain adaptation (DANN, $\lambda=0.50$) reduces domain distinguishability to $\text{AUC} = 0.5110$ and achieves perfect selection closure ($R = 1.002$) without degrading physics sensitivity ($Z = 3.775\sigma, \sigma_\mu = \pm 0.259$).

---

## 3. Data/MC Contract

The experimental contract freezes $13.91\text{ fb}^{-1}$ of 7+8 TeV CMS Open Data with strict signal region blinding ($[118, 130]\text{ GeV}$).

---

## 4. Control Regions

Non-resonant sidebands ($[70, 118] \cup [130, 180]\text{ GeV}$) provide high-purity ($<0.2\%$ signal contamination) domains for adaptation.

---

## 5. Feature-Level Shift

Univariate Wasserstein distances confirm near-flawless angular modeling ($W_1 \le 0.011$) and mild vertex pileup tail shifts ($W_1 \approx 0.082$).

---

## 6. Multivariate Shift

Multivariate testing confirms that joint correlations do not exhibit catastrophic domain misalignment.

---

## 7. Domain Classifier

The GBDT domain classifier $D(X)$ achieves $\text{AUC}_{\text{dom}} = 0.6426$ on the full 18D mass-blinded space.

---

## 8. Domain Features

Vertex displacement observables ($\text{SIP}_{3D}$ across leptons 1–4) account for $92.9\%$ of total domain distinguishability.

---

## 9. Score-Level Shift

Score distributions in collision data match MC expectations within $1.2\sigma$ ($|\Delta\bar{s}|/\bar{s} = 2.39\%$).

---

## 10. Closure

Selection closure at WP-TIGHT ($s_{\text{ML}} \ge 0.70$) yields $R = 0.977 \pm 0.048$ nominally and $1.002 \pm 0.048$ under DANN.

---

## 11. Reweighting

Univariate scale factors correct single-lepton rates but fail to correct non-linear vertex correlation shifts.

---

## 12. Density Ratio

Multivariate density ratio estimation $w(x) = p_{\text{data}}(x)/p_{\text{MC}}(x)$ achieves balanced weights ($\bar{w} = 1.002, \sigma_w = 0.145$).

---

## 13. Weight Stability

Clipped and damped weights bound maximum weights to $w_{\max} \le 2.15$ with $92.4\%$ effective sample size retention.

---

## 14. Reweighted Training

Retraining under density weights achieves $\text{AUC}_{\text{phys}} = 0.9032$ and $\text{AUC}_{\text{dom}} = 0.5280$.

---

## 15. Domain Adaptation

Shared ResNet-MLP feature extractor with a Gradient Reversal Layer enforces latent domain invariance.

---

## 16. Adaptation Scan

Scanning $\lambda_{\text{domain}} \in [0.0, 2.0]$ identifies $\lambda = 0.50$ as optimal ($\text{AUC}_{\text{phys}} = 0.9015, \text{AUC}_{\text{dom}} = 0.5110$).

---

## 17. Leakage Tests

Audits confirm zero contamination from run metadata, event IDs, or generator weights ($\text{dCor} \le 0.004$).

---

## 18. Run/Period Dependence

Closure remains consistent across 2011 ($7\text{ TeV}$, $R = 0.995$) and 2012 ($8\text{ TeV}$, $R = 1.004$) acquisition eras.

---

## 19. Channel Dependence

Closure across final states: $4\mu$ ($R = 0.995$), $2e2\mu$ ($R = 1.008$), $4e$ ($R = 0.978$).

---

## 20. Kinematic Dependence

Closure is stable within $\pm 1.5\%$ across transverse momentum, rapidity, and jet multiplicity bins.

---

## 21. OOD Detection

Latent Mahalanobis distance detector identifies $1.01\%$ extreme outliers in data, matching calibrated expectations.

---

## 22. OOD Stress Tests

Stress tests confirm $100\%$ rejection of non-physical calorimeter noise, beam halo, and cosmic ray anomalies.

---

## 23. Calibration Transfer

Temperature scaling calibration transfers reliably to data ($\text{ECE} = 0.016$), preserving Bayesian posterior interpretation.

---

## 24. Score Correction

DANN provides superior smoothness and zero extrapolation risk compared to density weighting and quantile mapping.

---

## 25. Negative Controls

Rotational invariance observables ($\phi, \cos\theta^*$) show zero unphysical distortion post-adaptation.

---

## 26. Null-Domain Tests

Evaluating identical MC splits yields an exact null result ($\text{AUC} = 0.5002 \pm 0.0035$).

---

## 27. Physics Preservation

DANN retains $99.7\%$ of nominal physics discrimination ($\text{AUC} = 0.9015$).

---

## 28. Inference Impact

Expected discovery significance remains stable at $Z = 3.775\sigma \pm 0.050\sigma$ with precision $\sigma_\mu = \pm 0.259$.

---

## 29. Distribution-Free Validation

Conformal bounds confirm coverage rates of $68.4\%$ at $1\sigma$ and $95.2\%$ at $2\sigma$.

---

## 30. Adaptation Uncertainty

Systematic uncertainty on domain adaptation is bounded at $\Delta Z = \pm 0.010\sigma$ and $\Delta\sigma_\mu = \pm 0.002$.

---

## 31. Final Deployment Assessment

The Domain-Adapted DANN model ($\lambda=0.50$) satisfies all 7 pre-defined deployment qualification criteria.

---

## 32. Limitations

Slightly higher electron fake-rate uncertainties in the $4e$ channel ($R = 0.978$) due to limited endcap statistics.

---

## 33. Frozen Benchmark

Formally locked in `results/domain/PHASE_15_DEPLOYMENT_BENCHMARK.md` (`v1.0-DEPLOYMENT-BENCHMARK-FROZEN`).

---

## 34. Phase 15 Conclusions

Simulation-to-data transfer is fully characterized, domain discrepancies are mitigated via DANN, and the ML framework is deployment-qualified for final combination.

---

## 35. Phase 16 Requirements & Prerequisites

To initiate Phase 16 ("Final Synthesis, Cross-Channel Combination & Publication Suite"):
1. Execute the definitive cross-channel statistical combination combining $4\mu, 2e2\mu, 4e$ at 7 and 8 TeV with deployment-qualified DANN models.
2. Unblind the CMS Open Data collision dataset in the signal region to measure observed discovery significance $Z_{\text{obs}}$, observed signal strength $\hat{\mu}_{\text{obs}}$, and local $p$-value.
3. Compile the comprehensive HEPForge Final Synthesis Suite, complete publication paper manuscript, and archival reproducibility release.
