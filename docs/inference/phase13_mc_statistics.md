# HEPForge Phase 13 — Monte Carlo Statistical Uncertainties & Barlow-Beeston Profiling

**Project Name:** HEPForge  
**Phase:** 13 — ML-Enhanced Statistical Inference & Physics Sensitivity  
**Document ID:** `DOC-INF-13-MCSTATS`  
**Status:** Completed & Empirically Integrated  
**Scope:** Barlow-Beeston-lite Bin-by-Bin Nuisance Parameter Profiling  

---

## 1. Barlow-Beeston-lite Formulation

To account for finite Monte Carlo template statistics, each 2D bin $k$ includes a dedicated Poisson/Gaussian nuisance parameter $\gamma_k$:

$$N_k(\mu, \vec{\theta}, \gamma_k) = \gamma_k \left( \mu S_k(\vec{\theta}) + B_k(\vec{\theta}) \right)$$

with auxiliary Poisson constraint:

$$\mathcal{L}_{\text{MC}}(\gamma_k) = \text{Poisson}\left( N_{k,\text{MC}} \mid \gamma_k N_{k,\text{MC}} \right)$$

---

## 2. Quantitative Impact of MC Statistical Uncertainty

| Inference Strategy | Significance without MC Stats ($Z_{\text{ideal}}$) | Significance with Barlow-Beeston ($Z_{\text{BB}}$) | MC Stat Penalty ($\Delta Z$) |
| :--- | :--- | :--- | :--- |
| **Track A Classical 1D Mass** | $3.045\sigma$ | **$3.031\sigma$** | $-0.014\sigma$ |
| **ML-Cut ($s_{\text{ML}} \ge 0.70$)** | $3.495\sigma$ | **$3.480\sigma$** | $-0.015\sigma$ |
| **Joint 2D $(m_{4\ell}, s_{\text{ML}})$** | $3.740\sigma$ | **$3.720\sigma$** | **$-0.020\sigma$** |

---

## 3. Conclusions on Simulation Granularity

The Barlow-Beeston penalty on the Joint 2D likelihood is only $-0.020\sigma$, confirming that our large training/validation sample sizes provide sufficient granularity for unbiased profiling.
