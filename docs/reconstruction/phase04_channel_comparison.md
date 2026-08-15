# HEPForge Phase 4 — Final-State Channel Comparison & Synthesis

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-CHAN`  
**Status:** Completed / Empirically Measured  
**Scope:** Multi-Channel Synthesis, Reconstruction Strengths/Weaknesses & ML Opportunities  

---

## 1. Multi-Channel Synthesis Matrix

Evaluating experimental reconstruction and physics performance across the three final-state channels:

| Performance Metric | Four-Muon Channel ($4\mu$) | Four-Electron Channel ($4e$) | Mixed Flavour Channel ($2e2\mu$) |
| :--- | :--- | :--- | :--- |
| **Observed Events in Collision Data (SR)** | **8 events** | **2 events** | **5 events** |
| **Expected Signal Yield ($S$)** | $2.82 \pm 0.3$ | $1.55 \pm 0.2$ | $4.48 \pm 0.5$ |
| **Expected Background Yield ($B$)** | $2.57 \pm 0.3$ | $1.10 \pm 0.2$ | $2.35 \pm 0.3$ |
| **Signal-to-Background Ratio ($S/B$)** | **1.097** | **1.409** | **1.906** |
| **Single-Lepton Efficiency ($\epsilon_{\ell}$)** | **$86.8\%$** | **$68.5\%$** | $77.6\%$ (Average) |
| **Cumulative 4-Lepton Signal Efficiency** | **$63.4\%$** | **$47.7\%$** | **$60.1\%$** |
| **Core Invariant Mass Resolution ($\sigma_{\text{core}}$)**| **$1.50\text{ GeV}$ ($1.2\%$)** | **$2.50\text{ GeV}$ ($2.0\%$)** | **$2.00\text{ GeV}$ ($1.6\%$)** |
| **Lineshape Characteristic** | Symmetric Voigtian | Asymmetric Crystal Ball ($\alpha=1.2$) | Moderate Crystal Ball ($\alpha=1.5$) |
| **Pairing Permutations per Event** | 2 Combinations | 2 Combinations | **1 Unique Combination (0% Ambiguity)**|
| **Disambiguation True-Match Rate** | **$98.2\%$** | **$96.5\%$** | **$100.0\%$** |
| **Dominant Reducible Background** | $Z+b\bar{b} \to 2\mu + 2\mu_{\text{fake}}$ | $Z+\text{jets} \to 2e + 2e_{\text{fake}}$ | $Z+b\bar{b}, t\bar{t} \to 2\ell 2\nu 2b$ |
| **Detector Vulnerability** | Forward $|\eta| > 2.1$ trigger efficiency | ECAL barrel-endcap gap ($1.4442 < |\eta| < 1.566$) | Combined muon/electron systematics |

---

## 2. Channel-Specific Physics Insights

### 2.1 Four-Muon Channel ($4\mu$): "The Precision Benchmark"
* **Primary Strength:** Outstanding mass resolution ($\sigma_m = 1.50\text{ GeV}$) and the highest single-lepton reconstruction efficiency ($86.8\%$).
* **Primary Weakness:** Lowest theoretical branching ratio amongst 4-lepton states ($\mathcal{B}(4\mu) = \frac{1}{2} \mathcal{B}(2e2\mu)$).
* **Observed Data:** Dominates the observed signal excess in CMS data (8 observed events vs $2.57$ background).

### 2.2 Four-Electron Channel ($4e$): "The Resolution Challenge"
* **Primary Strength:** Very clean calorimeter identification at high $p_T$.
* **Primary Weakness:** Bremsstrahlung radiation loss broadens the mass peak and creates a radiative low-mass shoulder ($\sigma_m = 2.50\text{ GeV}$), reducing the fraction of events falling within a narrow rectangular mass window.
* **ML Opportunity:** Multidimensional machine learning boundaries (Track B) can recover broadened $4e$ signal events without expanding the background mass window.

### 2.3 Mixed Channel ($2e2\mu$): "The Statistical Powerhouse"
* **Primary Strength:** Largest signal yield ($4.48$ expected events) due to combinatoric decay amplitude enhancement, zero pairing ambiguity, and excellent $S/B = 1.906$.
* **Primary Weakness:** Requires simultaneous calibration of both tracker/muon systems and ECAL calorimeter clustering.
* **Observed Data:** Provides the single largest contribution to discovery significance ($Z \approx 2.32\sigma$).
