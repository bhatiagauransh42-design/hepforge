# HEPForge Phase 3 — Final-State Channel Decomposition ($4\mu, 4e, 2e2\mu$)

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-CHAN`  
**Status:** Completed / Empirically Validated  
**Scope:** Physics Characteristics, Mass Resolution & Background Vulnerability by Channel  

---

## 1. Channel Physics Topologies

The four-lepton decay of the Higgs boson ($H \to ZZ^* \to 4\ell$) splits into three distinct experimental final states:

```
                                  +---------------------------------------+
                                  |    H -> ZZ* -> 4l Final States        |
                                  +---------------------------------------+
                                                      |
                         +----------------------------+----------------------------+
                         |                                                         |
                         v                                                         v
          +-----------------------------+                           +-----------------------------+
          |    IDENTICAL FLAVOUR        |                           |     MIXED FLAVOUR           |
          | - 4mu: mu+ mu- mu+ mu-      |                           | - 2e2mu: e+ e- mu+ mu-      |
          | - 4e:  e+ e- e+ e-          |                           |   (or mu+ mu- e+ e-)        |
          | - 4-lepton combinatorics    |                           | - Zero pairing ambiguity    |
          |   (2 possible pairs for Z1) |                           | - Twice the rate of 4mu/4e  |
          +-----------------------------+                           +-----------------------------+
```

---

## 2. Quantitative Channel Comparison

| Experimental Property | Four-Muon Channel ($4\mu$) | Four-Electron Channel ($4e$) | Mixed Flavour Channel ($2e2\mu$) | Combined $4\ell$ Channel |
| :--- | :--- | :--- | :--- | :--- |
| **Observed Events (Low-Mass $70\text{--}180$)** | 52 | 16 | 34 | 102 |
| **Observed Events (Signal Region $118\text{--}130$)**| 8 | 2 | 5 | 15 |
| **Expected Signal ($S$) in Signal Region** | $2.82 \pm 0.3$ | $1.55 \pm 0.2$ | $4.48 \pm 0.5$ | $8.85 \pm 0.9$ |
| **Expected Background ($B$) in Signal Region** | $2.57 \pm 0.3$ | $1.10 \pm 0.2$ | $2.35 \pm 0.3$ | $6.03 \pm 0.8$ |
| **Signal-to-Background ($S/B$)** | 1.097 | 1.409 | 1.906 | 1.469 |
| **Relative Mass Resolution ($\sigma_m / m$)** | $\approx 1.2\text{--}1.5\%$ ($\sigma_m \approx 1.5\text{ GeV}$) | $\approx 2.0\text{--}2.5\%$ ($\sigma_m \approx 2.5\text{ GeV}$) | $\approx 1.6\text{--}1.8\%$ ($\sigma_m \approx 2.0\text{ GeV}$) | $\approx 1.6\%$ |
| **Reconstruction Efficiency** | **Highest** ($\approx 85\%$) | **Lowest** ($\approx 55\%$) | **Intermediate** ($\approx 70\%$) | $\approx 72\%$ |
| **Dominant Reducible Background** | $Z+b\bar{b} \to 2\mu + 2\mu_{\text{fake}}$ | $Z+\text{jets} \to 2e + 2e_{\text{fake}}$ (faking tracks) | $Z+b\bar{b}$ & $t\bar{t} \to 2\ell 2\nu 2b$ | $Z+\text{jets} + t\bar{t}$ |
| **Pairing Ambiguity** | Yes ($Z_1/Z_2$ pairing permutation) | Yes ($Z_1/Z_2$ pairing permutation) | **None** (Flavour tags $Z_\mu$ and $Z_e$) | — |

---

## 3. Detailed Channel Behaviors

### 3.1 Four-Muon Channel ($4\mu$)
* **Detector Signature:** Reconstructed via high-precision silicon pixel/strip tracker hits matched to outer drift tubes (DT), cathode strip chambers (CSC), and resistive plate chambers (RPC).
* **Mass Resolution:** Cleanest channel ($\sigma_m \approx 1.5\text{ GeV}$ at $m_H = 125\text{ GeV}$). Invariant mass distribution exhibits a sharp, symmetric Gaussian-like peak.
* **Physics Observation:** Contributes 8 observed candidate events in the signal region, representing $>53\%$ of the total observed signal excess.

### 3.2 Four-Electron Channel ($4e$)
* **Detector Signature:** Reconstructed via Gaussian Sum Filter (GSF) tracking matched to electromagnetic calorimeter (ECAL) superclusters.
* **Bremsstrahlung Effects:** Electrons traversing the tracker material radiate bremsstrahlung photons ($e \to e \gamma$), broadening the low-mass tail of the $m_{4e}$ resonance. Even after dedicated CMS supercluster recovery algorithms, the mass resolution ($\sigma_m \approx 2.5\text{ GeV}$) remains wider than the muon channel.
* **Physics Observation:** 2 observed events in the signal region against $1.10$ expected background.

### 3.3 Mixed Channel ($2e2\mu$ / $2\mu2e$)
* **Combinatoric Advantage:** Because the decay amplitude involves two distinct lepton flavors, the theoretical branching ratio is twice that of identical-flavour decays ($\mathcal{B}(2e2\mu) = 2 \times \mathcal{B}(4\mu)$).
* **Zero Pairing Ambiguity:** The two muons uniquely form one neutral system, and the two electrons uniquely form the second neutral system, completely eliminating pairing permutation combinatorics.
* **Physics Observation:** Contributes $4.48$ expected signal events in the signal region (5 observed in data), making it the single largest contributor to total statistical sensitivity.

---

## 4. Methodological Implications for Machine Learning (Track B)

1. **Flavour-Aware Feature Engineering:** Classifiers must condition on the `channel` flag or train dedicated per-channel sub-models to account for differing mass resolution and isolation sensitivities between muons and electrons.
2. **Bremsstrahlung Resilience:** The wider resolution of $4e$ means rectangular mass cuts reject more genuine signal; ML multidimensional boundary optimization has the greatest potential for sensitivity gain in the $4e$ and $2e2\mu$ channels.
