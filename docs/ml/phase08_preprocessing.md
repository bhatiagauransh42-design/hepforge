# HEPForge Phase 8 — Preprocessing Pipeline & Feature Standardization Rules

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-PREP`  
**Status:** Completed / Rules Frozen  
**Scope:** Scaling Architectures, Log-Transformations, Robust Normalization & Training-Only Parameter Fitting  

---

## 1. Golden Rule of Preprocessing Isolation

> [!IMPORTANT]
> **Zero Future-Information Leakage in Preprocessing:**
> All preprocessing transformations (means $\mu_X$, standard deviations $\sigma_X$, medians, interquartile ranges, quantile boundaries) **MUST be computed strictly and exclusively on the `TRAIN` partition**. The fitted transformer is then applied unchanged to transform `VAL` and `TEST` sets. Fitting scalers across the full dataset is strictly prohibited.

---

## 2. Feature-Specific Transformation Pipeline

| Feature Class | Raw Representation | Transformation Applied | Mathematical Formula | Preprocessing Objective |
| :--- | :--- | :--- | :--- | :--- |
| **Lepton Transverse Momenta** | $p_T^{\ell_1 \dots \ell_4} \in [5, 200]\text{ GeV}$ | Robust Quantile / Standard Scaling | $z = \frac{p_T - \mu_{\text{train}}}{\sigma_{\text{train}}}$ | Centers gradient descent across scales |
| **Lepton Isolation** | $I_{\text{rel}}^{\ell_1 \dots \ell_4} \in [0, 0.60]$ | Logarithmic Compression + Standard | $z = \ln(1 + I_{\text{rel}})$ | Compresses extreme QCD jet tails |
| **Impact Parameter** | $\text{SIP}_{3D}^{\ell_1 \dots \ell_4} \in [0, 10.0]$ | Logarithmic Compression + Standard | $z = \ln(1 + \text{SIP}_{3D})$ | Stabilizes exponential lifetime tails |
| **Angular Observables** | $\cos\theta^*, \cos\theta_{1,2} \in [-1, 1]$ | None (Already bounded) | $z = \cos\theta$ | Preserves bounded physical $[-1, 1]$ range |
| **Azimuthal Angles** | $\Phi, \Phi_1, \phi_i \in [0, 2\pi]$ | Sine / Cosine Decomposition | $z_1 = \sin\phi, z_2 = \cos\phi$ | Preserves $2\pi$ cyclical continuity |
| **Decay Channel Tag** | $\text{channel} \in \{1, 2, 3\}$ | One-Hot Encoding | $[1, 0, 0], [0, 1, 0], [0, 0, 1]$ | Avoids artificial ordinal bias |

---

## 3. Preprocessing Verification Audit

Applying the training-fitted transformer to validation and test partitions produces zero NaN/infinite values and preserves exact feature distributions without data leakage.
