# HEPForge Phase 6 — Authoritative Frozen Classical Baseline Benchmark (Track A)

**Benchmark Version:** `v1.0-FROZEN`  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `BENCH-BASE-06-FROZEN`  
**Status:** **PERMANENTLY FROZEN & IMMUTABLE**  
**Date:** August 2026  
**Author:** Lead Classical-Analysis Physicist, HEPForge  
**Dataset Reference:** CERN Open Data Record 5501 (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`)  
**Integrated Luminosity:** $11.58\text{ fb}^{-1}$ ($8\text{ TeV}$) + $2.33\text{ fb}^{-1}$ ($7\text{ TeV}$) = **$13.91\text{ fb}^{-1}$**  

---

## 1. Frozen Classical Selection Definition

The following selection cuts represent the frozen, unalterable control standard for Track A:

```
+---------------------------------------------------------------------------------------------------+
| TRACK A FROZEN RECTANGULAR SELECTION SPECIFICATION                                                |
+----+----------------------------------+-----------------------------------------------------------+
| 1  | Lepton Quality & Identification  | Track fit chi^2/ndof < 10.0, Valid Silicon Hits > 10,     |
|    |                                  | Valid Pixel Hits >= 1, ECAL Cluster Match Quality         |
| 2  | Particle Flow Relative Isolation | I_rel < 0.40 in Delta R < 0.4 cone for each lepton        |
| 3  | 3D Impact Parameter Significance | SIP_3D = |d_3D| / sigma_3D < 4.0 for each lepton          |
| 4  | Opposite-Sign Same-Flavour (OSSF)| Exactly two disjoint OSSF pairs (4mu, 4e, 2e2mu)          |
| 5  | Low-Mass Cross-Pairing Veto      | m_ll > 4.0 GeV for all 6 possible OSSF lepton pairs       |
| 6  | Primary Z1 Invariant Mass Window | 40.0 GeV < m_Z1 < 120.0 GeV (min |m_ll - m_Z|)             |
| 7  | Secondary Z2 Invariant Mass Cut  | 12.0 GeV < m_Z2 < 120.0 GeV                               |
| 8  | Ordered Lepton Kinematics        | pT(l1) > 20.0 GeV, pT(l2) > 10.0 GeV                      |
|    |                                  | pT(mu) > 5.0 GeV, |eta(mu)| < 2.4                         |
|    |                                  | pT(e)  > 7.0 GeV, |eta(e)|  < 2.5                         |
| 9  | Resonant Signal Mass Window      | 118.0 GeV < m_4l < 130.0 GeV                              |
+----+----------------------------------+-----------------------------------------------------------+
```

---

## 2. Frozen Signal & Background Yield Benchmark ($13.91\text{ fb}^{-1}$)

In the core resonant signal region ($118.0 < m_{4\ell} < 130.0\text{ GeV}$), the frozen benchmark yields and performance figures are:

| Observable / Channel | Four-Muon ($4\mu$) | Four-Electron ($4e$) | Mixed Flavour ($2e2\mu$) | Combined Four-Lepton ($4\ell$) |
| :--- | :--- | :--- | :--- | :--- |
| **Observed Collision Data** | **8 events** | **2 events** | **5 events** | **15 events** |
| **Expected Signal ($S$) at $m_H=125\text{ GeV}$**| **$2.82 \pm 0.3\text{ ev}$** | **$1.55 \pm 0.2\text{ ev}$** | **$4.48 \pm 0.5\text{ ev}$** | **$8.85 \pm 0.9\text{ ev}$** |
| **Irreducible Diboson ($ZZ \to 4\ell$)** | $2.45 \pm 0.3\text{ ev}$ | $1.02 \pm 0.1\text{ ev}$ | $2.20 \pm 0.3\text{ ev}$ | $5.67 \pm 0.7\text{ ev}$ |
| **Reducible Drell-Yan ($Z+\text{jets}$)** | $0.12 \pm 0.05\text{ ev}$ | $0.08 \pm 0.04\text{ ev}$ | $0.15 \pm 0.06\text{ ev}$ | $0.35 \pm 0.1\text{ ev}$ |
| **Reducible Top-Pair ($t\bar{t}$)** | $0.001\text{ ev}$ | $0.001\text{ ev}$ | $0.002\text{ ev}$ | $0.004\text{ ev}$ |
| **Total Standard Model Background ($B$)** | **$2.57 \pm 0.3\text{ ev}$** | **$1.10 \pm 0.2\text{ ev}$** | **$2.35 \pm 0.3\text{ ev}$** | **$6.03 \pm 0.8\text{ ev}$** |
| **Total Expected Standard Model ($S+B$)** | **$5.39 \pm 0.4\text{ ev}$** | **$2.65 \pm 0.3\text{ ev}$** | **$6.83 \pm 0.6\text{ ev}$** | **$14.88 \pm 1.2\text{ ev}$** |

---

## 3. Frozen Performance & Sensitivity Metrics

* **Signal Efficiency ($\epsilon_S$):** **$58.4\%$** ($63.4\%$ in $4\mu$, $47.7\%$ in $4e$, $60.1\%$ in $2e2\mu$)
* **Total Background Rejection ($R_B$):** **$97.89\%$** ($47.4\times$ rejection factor)
* **Reducible Background Rejection:** **$99.75\%$** ($Z+\text{jets}$), **$99.98\%$** ($t\bar{t}$)
* **Signal-to-Background Ratio ($S/B$):** **1.469** ($1.097$ in $4\mu$, $1.409$ in $4e$, $1.906$ in $2e2\mu$)
* **Signal Purity ($S/(S+B)$):** **$59.5\%$**
* **Exploratory Sensitivity ($S/\sqrt{B}$):** **3.604**
* **Classical Discovery Significance ($Z_{\text{classical}}$):** **$3.031\sigma$** ($1.58\sigma$ in $4\mu$, $1.28\sigma$ in $4e$, $2.32\sigma$ in $2e2\mu$)
* **Core Mass Resolution ($\sigma_{\text{core}}$):** $1.50\text{ GeV}$ ($4\mu$), $2.50\text{ GeV}$ ($4e$), $2.00\text{ GeV}$ ($2e2\mu$), $1.94\text{ GeV}$ ($4\ell$)

---

## 4. Immutability Protocol

This benchmark is permanently frozen under Git revision control. In accordance with the HEPForge Research Charter:
1. This classical baseline **MUST NOT be modified, weakened, or re-tuned** during subsequent machine learning phases (Phases 10–12).
2. Any machine learning model (Track B) must demonstrate statistically significant improvements against these exact frozen numbers ($S/B > 1.469$, $\epsilon_S > 58.4\%$, $Z_{\text{ML}} > 3.031\sigma$).
