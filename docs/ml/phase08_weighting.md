# HEPForge Phase 8 — Physical Event Weighting & Loss Balancing Framework

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-WGHT`  
**Status:** Completed / Specification Frozen  
**Scope:** Physical Normalization Weights, Generator Cross Sections, Negative Weight Audits & Loss Weighting  

---

## 1. Physical Normalization Weight Formula

Each simulated Monte Carlo event $i$ from process $p$ carries a physical cross-section normalization weight $w_i$ corresponding to the combined $13.91\text{ fb}^{-1}$ dataset:

$$w_i = \frac{\mathcal{L}_{\text{int}} \cdot \sigma_p \cdot \text{SF}_p}{N_{\text{gen}, p}}$$

![Event Weight Distributions](file:///d:/hep%20forge/figures/phase08/fig08_event_weight_distributions.png)

---

## 2. Event Weight Specification by Simulation Dataset

| Simulation Dataset | Physics Process | Integrated Luminosity ($\mathcal{L}$) | Cross Section ($\sigma_p$) | Scale Factor ($\text{SF}$) | Generated Events ($N_{\text{gen}}$) | Event Weight ($w_i$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`HZZ12`** | $H \to ZZ^* \to 4\ell$ ($m_H=125$) | $11,580\text{ pb}^{-1}$ | $0.0065\text{ pb}$ | $1.000$ | $299,973$ | **$2.509 \times 10^{-4}$** |
| **`ZZ12`** | $ZZ \to 4\ell$ (Diboson) | $11,580\text{ pb}^{-1}$ | $0.0770\text{ pb}$ | $1.386$ | $1,499,064$ | **$8.241 \times 10^{-4}$** |
| **`DY5012`** | $Z+\text{jets} \to 2\ell + 2\text{fakes}$ | $11,580\text{ pb}^{-1}$ | $2955.0\text{ pb}$ | $1.120$ | $29,426,492$ | **$1.303 \times 10^{-3}$** |
| **`TTBar12`** | $t\bar{t} \to 2\ell 2\nu 2b$ | $11,580\text{ pb}^{-1}$ | $200.00\text{ pb}$ | $1.000$ | $6,423,106$ | **$3.606 \times 10^{-4}$** |

---

## 3. Negative Weight & Loss Weighting Protocols

1. **Negative Weights Audit:** The selected CMS Open Data samples (`PYTHIA6` and leading-order `POWHEG`) contain **strictly zero negative event weights** ($w_i > 0$ for all $55,000$ events).
2. **Training Loss Weighting:** To prevent dominant background classes from overpowering the minority signal class during gradient descent, models in Phase 10/11 will be trained using **effective class balancing weights** $W_c = \frac{N_{\text{total}}}{2 N_c}$, while all final validation and test evaluations will strictly use the **physical normalization weights** $w_i$.
