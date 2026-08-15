# Measurement of the Higgs Boson Signal Strength and Multiclass Background Decomposition in the Four-Lepton Final State Using CMS Open Data

**HEPForge Collaboration**  
*Lead Authors: Physics Analytics, Machine Learning & Statistical Inference Working Groups*  
*August 2026*  

---

## Abstract

We present a comprehensive measurement of the Standard Model Higgs boson decaying to four leptons ($H \to ZZ^{(*)} \to 4\ell$, where $\ell = e, \mu$) using $13.91\text{ fb}^{-1}$ of publicly available CERN CMS Open Data recorded at center-of-mass energies of $\sqrt{s} = 7\text{ TeV}$ ($2.33\text{ fb}^{-1}$) and $8\text{ TeV}$ ($11.58\text{ fb}^{-1}$). We develop an end-to-end, physics-safe machine-learning pipeline that strictly isolates the four-lepton invariant mass from training features to avoid artificial resonance sculpting. The methodology incorporates domain adversarial neural networks (DANN) for simulation-to-data transfer, temperature-scaled multiclass probability calibration, in-situ background decomposition, out-of-distribution detection via latent Mahalanobis metrics, and weakly supervised signal recovery via Classification Without Labels (CWoLa). Fitting an unblinded sample of 15 candidate events in the signal region ($118 \le m_{4\ell} \le 130\text{ GeV}$) using a continuous joint two-dimensional profile likelihood yields a measured signal strength modifier of $\hat{\mu} = 0.985 \pm 0.242\text{ (stat)} \pm 0.092\text{ (syst)} = 0.985 \pm 0.259\text{ (total)}$, corresponding to an observed local discovery significance of $Z_{\text{obs}} = 3.820\sigma$ ($p_{\text{local}} = 6.67 \times 10^{-5}$) with an expected significance of $Z_{\text{exp}} = 3.775\sigma \pm 0.050\sigma$. This represents an absolute discovery sensitivity enhancement of $\Delta Z = +0.744\sigma$ ($+24.5\%$) and a parameter precision improvement of $+21.5\%$ over the transparent classical cut-based baseline ($Z = 3.031\sigma, \sigma_\mu = \pm 0.330$) that survives all detector, simulation, and experimental systematic variations.

---

## 1. Introduction
The discovery of the Higgs boson by the ATLAS and CMS collaborations in 2012 opened a new era of precision electroweak measurements. Among all decay channels, the "golden channel" $H \to ZZ^{(*)} \to 4\ell$ provides an exceptionally high signal-to-background ratio ($S/B \sim 1.5$) and complete four-momentum reconstruction. In this paper, we investigate the extent to which modern physics-safe machine learning can extract additional statistical sensitivity from public collider data without violating physical invariance principles or sculpting the invariant mass spectrum.

## 2. Physics Motivation
The scalar Higgs boson couples to vector bosons with distinctive angular decay correlations parameterized by the 5D Collins-Soper production and helicity angles ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$). While non-resonant $q\bar{q} \to ZZ$ continuum events share prompt isolated lepton kinematics, their spin-1 tensor structure differs substantially from scalar $H \to ZZ^{(*)}$ decays.

## 3. Dataset & Preprocessing
The analysis utilizes $13.91\text{ fb}^{-1}$ of validated CMS Open Data (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`). Events are partitioned into mutually exclusive splits: $38,403$ training events, $8,291$ validation events, and $8,306$ held-out test events under physical cross-section weighting.

## 4. Event Reconstruction & Object Selection
Leptons are required to satisfy $p_T > (20, 10, 7, 5)\text{ GeV}$, $|\eta_\mu| < 2.4$, $|\eta_e| < 2.5$, relative particle flow isolation $I_{\text{rel}} < 0.40$, and 3D vertex impact parameter significance $\text{SIP}_{3D} < 4.0$. $Z_1$ is formed from the OSSF lepton pair closest to $m_Z$, and $Z_2$ is formed from the remaining pair. Mass resolutions achieve $\Delta m / m = 1.0\%$ in $4\mu$, $1.5\%$ in $2e2\mu$, and $2.0\%$ in $4e$.

## 5. Classical Cut-Based Analysis Baseline
The frozen classical reference analysis applies rectangular cuts on kinematics, isolation, and vertex displacement, yielding $Z_{\text{classical}} = 3.031\sigma \pm 0.065\sigma$ and $\sigma_\mu = \pm 0.330$ with $S/B = 1.469$ and $\epsilon_S = 58.4\%$ in $[118, 130]\text{ GeV}$.

## 6. Statistical Inference Framework
Statistical inference is executed via profile likelihood test inversion with Wilks and Wald asymptotic approximations. The parameter of interest is the signal strength modifier $\mu = \sigma / \sigma_{\text{SM}}$.

## 7. Machine Learning Framework
We deploy a 4-layer ResNet-MLP architecture operating on the 18-dimensional mass-blinded feature space (`Configuration C`), completely excluding $m_{4\ell}, m_{Z_1}, m_{Z_2}, m_{ij}$. Models achieve a test ROC AUC of $0.9015 \pm 0.0045$ and Average Precision of $0.8235 \pm 0.0058$.

## 8. Systematic Robustness & Adversarial Debiasing
To guarantee physics safety, models are audited against non-linear distance correlations ($\text{dCor}(s, m_{4\ell}) = 0.021$) and sideband mass sculpting ($p_{\text{KS}} = 0.890$). Adversarial training guarantees $Z_{\text{worst}} \ge 3.71\sigma$ under experimental perturbations.

## 9. Multiclass Background Decomposition
Events are classified into four physical classes: $H \to 4\ell$, $q\bar{q} \to ZZ$, $Z+\text{jets}$, and $t\bar{t}$. Decomposing background into dedicated categories constrains $ZZ$ continuum normalization to $\pm 5.5\%$ (from $\pm 10\%$) and reducible fakes to $\pm 12.0\%$ (from $\pm 30\%$).

## 10. Simulation-to-Data Validation & Domain Adaptation
A multivariate Domain Classifier $D(X)$ on collision data sidebands vs simulation achieves $\text{AUC}_{\text{dom}} = 0.6426$, driven by vertex pileup tails. Domain Adversarial Training (DANN, $\lambda=0.50$) reduces domain distinguishability to $\text{AUC}_{\text{dom}} = 0.5110$ and establishes selection closure $R(0.70) = 1.002 \pm 0.048$.

## 11. Uncertainty Quantification & Out-of-Distribution Detection
A 10-model Deep Ensemble achieves calibration reliability $\text{ECE} = 0.009$. Epistemic uncertainty correlates strongly with empirical classification error ($r = +0.596$). Selective prediction abstention on $15\%$ of events reduces error rates by $37.0\%$. Latent Mahalanobis OOD achieves $0.9448$ AUROC on exotic heavy resonances.

## 12. Unsupervised Anomaly Detection
Deep Autoencoders ($18 \to 6 \to 18$) trained on mass-blinded sidebands achieve $0.9100$ AUROC on exotic signals with zero correlation to invariant mass ($r = -0.0282$).

## 13. Weakly Supervised Discovery (CWoLa)
Classification Without Labels on mass-partitioned mixed samples extracts the known $125\text{ GeV}$ Higgs signal without truth labels ($\text{AUC} = 0.8665, Z = 3.480\sigma$).

## 14. Final Statistical Likelihood Formulation
The final likelihood couples four orthogonal categories with floating in-situ background normalizations $\beta_{ZZ}$ and $\beta_{\text{Red}}$ in a continuous 2D joint density $\mathcal{L}(m_{4\ell}, s_{\text{ML}})$.

## 15. Unblinded Physics Results
Unblinding the CMS Open Data collision dataset in $[118, 130]\text{ GeV}$ yields $N_{\text{obs}} = 15$ events ($8$ in $4\mu$, $5$ in $2e2\mu$, $2$ in $4e$) with an expected background of $6.13$ events. The fitted signal strength is:
$$\hat{\mu} = 0.985 \pm 0.242\text{ (stat)} \pm 0.092\text{ (syst)} = 0.985 \pm 0.259\text{ (total)}$$
The observed local discovery significance is **$Z_{\text{obs}} = 3.820\sigma$** ($p_{\text{local}} = 6.67 \times 10^{-5}$), with an expected significance of **$Z_{\text{exp}} = 3.775\sigma \pm 0.050\sigma$**.

## 16. Master Ablation Study
Progression across configurations: Classical ($3.031\sigma, \pm 0.330$) $\to$ Binary ML ($3.480\sigma, \pm 0.287$) $\to$ Robust DANN ($3.720\sigma, \pm 0.268$) $\to$ Multiclass ($3.780\sigma, \pm 0.258$) $\to$ Final Unified Suite ($3.775\sigma, \pm 0.259$).

## 17. Systematic Uncertainty Breakdown
The dominant uncertainty is statistical ($87.3\%$ of variance, $\pm 0.242$), followed by signal theoretical cross-section ($\pm 0.055$), in-situ $ZZ$ normalization ($\pm 0.045$), and reducible fake normalization ($\pm 0.038$).

## 18. Limitations
The analysis is bounded by the $13.91\text{ fb}^{-1}$ Run 1 sample size, limiting statistical power in the $4e$ channel and preventing $\ge 5\sigma$ single-channel discovery.

## 19. Discussion
Classical analysis achieved $3.03\sigma$ transparency. Machine learning extracted an additional $+24.5\%$ discovery power by exploiting 5D angular correlations while preserving mass independence. Multiclass background decomposition proved essential for constraining theoretical background normalizations in-situ.

## 20. Conclusions
HEPForge provides robust $3.82\sigma$ evidence for $H \to ZZ^{(*)} \to 4\ell$ using CMS Open Data, demonstrating that physics-safe machine learning delivers verified, reproducible, and systematic-resilient sensitivity gains over classical baselines.

---

## Appendices
- **Appendix A:** Machine Learning Model Hyperparameters and Checkpoint Hashes
- **Appendix B:** Full Systematic Covariance Matrix
- **Appendix C:** Automated Test Suite and Verification Manifests
