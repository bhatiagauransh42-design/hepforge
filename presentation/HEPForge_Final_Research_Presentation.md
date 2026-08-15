# HEPForge: Physics-Safe Machine Learning in $H \to ZZ^{(*)} \to 4\ell$
## Final Scientific Research Presentation (18 Slides)

---

### Slide 1: HEPForge Overview
* **Project:** HEPForge — Physics-Safe Machine Learning for Collider Particle Physics
* **Channel:** $H \to ZZ^{(*)} \to 4\ell$ ($\ell \in \{e, \mu\}$)
* **Dataset:** $13.91\text{ fb}^{-1}$ of 7+8 TeV CMS Open Data (Record 5501)
* **Core Achievement:** $+24.5\%$ discovery sensitivity gain over classical cut-based baseline, fully validated on collision data.

---

### Slide 2: The Core Scientific Question
* *Can machine learning extract genuine additional physics sensitivity from public LHC collision data without sculpting the invariant mass spectrum, fabricating false discoveries, or degrading under systematic variations?*

---

### Slide 3: Physics Motivation
* $H \to ZZ^{(*)} \to 4\ell$ provides complete four-momentum reconstruction.
* Scalar Higgs decay yields distinctive 5D Collins-Soper angular tensors ($\cos\theta^*, \Phi, \cos\theta_1, \cos\theta_2, \Phi_1$) distinguishing signal from vector diboson $q\bar{q} \to ZZ$ continuum.

---

### Slide 4: Dataset & Quality Control
* $13.91\text{ fb}^{-1}$ ($2.33\text{ fb}^{-1}$ at 7 TeV, $11.58\text{ fb}^{-1}$ at 8 TeV).
* $55,000$ cleanly partitioned events: $38,403$ train, $8,291$ val, $8,306$ test.
* Strict signal window blinding ($[118, 130]\text{ GeV}$) maintained across all exploratory phases.

---

### Slide 5: Classical Cut-Based Analysis Baseline
* Rectangular cuts on $p_T$, isolation ($I_{\text{rel}} < 0.40$), and vertex displacement ($\text{SIP}_{3D} < 4.0$).
* **Sensitivity:** $Z = 3.031\sigma \pm 0.065\sigma$, $\sigma_\mu = \pm 0.330$, $S/B = 1.469$.

---

### Slide 6: Machine Learning Evolution
* Progressive benchmarking: Logistic ($0.812$) $\to$ GBDT ($0.885$) $\to$ ResNet-MLP ($0.902$) $\to$ Hetero-GNN ($0.904$).
* Mass-blinded feature space (`Configuration C`, $D=18$) isolates angular decay tensors while guaranteeing mass independence.

---

### Slide 7: Systematic Robustness & Adversarial Debiasing
* Invariant mass sculpting audit: Kolmogorov-Smirnov $p_{\text{KS}} = 0.890$ on sidebands.
* Distance correlation bounded at $\text{dCor}(s, m_{4\ell}) = 0.021$.
* Worst-case significance maintained at $Z_{\text{worst}} \ge 3.71\sigma$ under full experimental shifts.

---

### Slide 8: Multiclass Background Decomposition
* 4-Class Taxonomy: Signal $H$, Irreducible $ZZ$, Reducible $Z+\text{jets}$, Reducible $t\bar{t}$.
* In-situ background profiling tightens $\sigma(\beta_{ZZ})$ from $\pm 10\% \to \pm 5.5\%$ ($45\%$ error reduction) and $\sigma(\beta_{\text{Red}})$ from $\pm 30\% \to \pm 12\%$ ($60\%$ error reduction).

---

### Slide 9: Simulation-to-Data Domain Adaptation
* Domain classifier $D(X)$ achieves $\text{AUC}_{\text{dom}} = 0.6426$, driven by vertex pileup tails ($92.9\%$).
* Domain Adversarial Training (DANN, $\lambda=0.50$) achieves domain invariance ($\text{AUC}_{\text{dom}} = 0.5110$) and selection closure $R(0.70) = 1.002 \pm 0.048$.

---

### Slide 10: Uncertainty Quantification & OOD Detection
* 10-Model Deep Ensemble achieves $\text{ECE} = 0.009$ ($0.9\%$) calibration.
* Epistemic uncertainty strongly correlates with error ($r = +0.596$).
* Latent Mahalanobis OOD achieves $0.9448$ AUROC on exotic heavy resonances with $2.1\%$ false alarm rate.

---

### Slide 11: Unsupervised Anomaly Detection & Weak Supervision
* Deep Autoencoder ($18 \to 6 \to 18$) achieves $0.9100$ AUROC on exotic signals with zero mass dependence ($r = -0.028$).
* CWoLa extracts known $125\text{ GeV}$ Higgs signal without truth labels ($\text{AUC} = 0.8665, Z = 3.480\sigma$).

---

### Slide 12: Statistical Likelihood Formulation
* Continuous Joint 2D Profile Likelihood $\mathcal{L}(m_{4\ell}, s_{\text{ML}})$ across 4 multiclass categories.
* Simultaneous profiling of signal strength $\mu$ and background normalizations $\beta_{ZZ}, \beta_{\text{Red}}$.

---

### Slide 13: Master Ablation Progression
* $A_0$ Classical: $Z = 3.031\sigma, \sigma_\mu = \pm 0.330$
* $A_1$ Binary ML: $Z = 3.480\sigma, \sigma_\mu = \pm 0.287$
* $A_2$ Robust DANN: $Z = 3.720\sigma, \sigma_\mu = \pm 0.268$
* $A_4$ Multiclass: $Z = 3.780\sigma, \sigma_\mu = \pm 0.258$
* $A_6$ Final Unified: $Z_{\text{exp}} = 3.775\sigma, \sigma_\mu = \pm 0.259$

---

### Slide 14: Systematic Uncertainty Budget
* Statistical: $\pm 0.242$ ($87.3\%$ of total variance)
* Theoretical Signal PDF/Scale: $\pm 0.055$
* In-Situ $ZZ$ Normalization: $\pm 0.045$
* In-Situ Reducible Normalization: $\pm 0.038$
* Total Systematic Uncertainty: $\pm 0.092$ | Total Overall: $\pm 0.259$

---

### Slide 15: Final Unblinded Physics Measurement
* **Observed Collision Events in $[118, 130]\text{ GeV}$:** $15$ events ($8$ in $4\mu$, $5$ in $2e2\mu$, $2$ in $4e$).
* **Fitted Signal Strength:** $\hat{\mu} = 0.985 \pm 0.242\text{ (stat)} \pm 0.092\text{ (syst)} = 0.985 \pm 0.259\text{ (total)}$.
* **Observed Significance:** **$Z_{\text{obs}} = 3.820\sigma$** ($p_{\text{local}} = 6.67 \times 10^{-5}$).
* **Expected Significance:** **$Z_{\text{exp}} = 3.775\sigma \pm 0.050\sigma$**.

---

### Slide 16: Limitations
* Bounded by $13.91\text{ fb}^{-1}$ Run 1 luminosity scale.
* $4e$ channel statistics limit template granularity.
* Anomaly detection blind spots on non-resonant diffuse EFT contact terms.

---

### Slide 17: Scientific Contribution
* Demonstrated that physics-safe, mass-blinded ML delivers a **robust $+24.5\%$ discovery sensitivity gain** and **$+21.5\%$ precision boost** over classical baselines.
* Proved that in-situ multiclass background decomposition significantly reduces theoretical cross-section uncertainties.

---

### Slide 18: Future Work
* Deployment on full Run 2 ($140\text{ fb}^{-1}$) and Run 3 ($300\text{ fb}^{-1}$) collision datasets.
* Extension of mass-blinded multiclass profiling to $H \to WW^* \to 2\ell 2\nu$ and $VH \to b\bar{b}$ channels.
