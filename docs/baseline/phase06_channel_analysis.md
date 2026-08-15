# HEPForge Phase 6 — Channel-Specific Baseline Analysis ($4\mu, 4e, 2e2\mu$)

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-CHAN`  
**Status:** Completed / Baseline Frozen  
**Scope:** Tri-Channel Cut-Flows, Kinematic Differences, Resolutions & Selection Uniformity  

---

## 1. Tri-Channel Performance Breakdown

Evaluating the classical baseline selection across the three four-lepton decay topologies:

![Tri-Channel Performance Comparison](file:///d:/hep%20forge/figures/phase06/fig05_channel_comparison_cutflow_mass.png)

| Performance Observable | Four-Muon Channel ($4\mu$) | Four-Electron Channel ($4e$) | Mixed Flavour Channel ($2e2\mu$) | Combined Four-Lepton ($4\ell$) |
| :--- | :--- | :--- | :--- | :--- |
| **Observed Events in Collision Data** | **8 events** | **2 events** | **5 events** | **15 events** |
| **Expected Signal ($S$) at $m_H=125\text{ GeV}$**| **$2.82 \pm 0.3\text{ ev}$** | **$1.55 \pm 0.2\text{ ev}$** | **$4.48 \pm 0.5\text{ ev}$** | **$8.85 \pm 0.9\text{ ev}$** |
| **Expected Total Background ($B$)** | **$2.57 \pm 0.3\text{ ev}$** | **$1.10 \pm 0.2\text{ ev}$** | **$2.35 \pm 0.3\text{ ev}$** | **$6.03 \pm 0.8\text{ ev}$** |
| **Signal-to-Background Ratio ($S/B$)** | **1.097** | **1.409** | **1.906** | **1.469** |
| **Signal Purity ($S / (S+B)$)** | **$52.3\%$** | **$58.5\%$** | **$65.6\%$** | **$59.5\%$** |
| **Cumulative Signal Efficiency ($\epsilon_S$)**| **$63.4\%$** | **$47.7\%$** | **$60.1\%$** | **$58.4\%$** |
| **Core Invariant Mass Resolution ($\sigma_{\text{core}}$)**| **$1.50\text{ GeV}$ ($1.2\%$)** | **$2.50\text{ GeV}$ ($2.0\%$)** | **$2.00\text{ GeV}$ ($1.6\%$)** | **$1.94\text{ GeV}$ ($1.55\%$)** |
| **Full Width at Half Maximum (FWHM)** | **$3.53\text{ GeV}$** | **$6.28\text{ GeV}$** | **$4.85\text{ GeV}$** | **$4.75\text{ GeV}$** |
| **Approximate Channel Significance ($Z_\sigma$)**| **$1.58\sigma$** | **$1.28\sigma$** | **$2.32\sigma$** | **$3.031\sigma$** |

---

## 2. Channel Dynamics & Performance Drivers

1. **Four-Muon Channel ($4\mu$):**
   * **Strength:** High reconstruction efficiency ($86.8\%$ per muon) and exceptional tracker/spectrometer momentum resolution ($\sigma_m = 1.50\text{ GeV}$).
   * **Data Agreement:** 8 events observed in collision data vs $5.39$ expected ($S+B$), consistent with statistical expectation ($+1.1\sigma$).
2. **Four-Electron Channel ($4e$):**
   * **Challenge:** Silicon tracker bremsstrahlung radiation broadens the mass resolution ($\text{FWHM} = 6.28\text{ GeV}$) and reduces the single-electron reconstruction efficiency ($68.5\%$).
   * **Data Agreement:** 2 events observed vs $2.65$ expected ($S+B$).
3. **Mixed Flavour Channel ($2e2\mu$ / $2\mu2e$):**
   * **Statistical Dominance:** Unique OSSF pairing ($0\%$ combinatoric ambiguity) combined with double decay rate ($\mathcal{B}(2e2\mu) = 2 \mathcal{B}(4\mu)$) yields the highest signal yield ($4.48\text{ ev}$) and cleanest purity ($S/B = 1.906$).
   * **Data Agreement:** 5 events observed vs $6.83$ expected ($S+B$).

---

## 3. Justification for Selection Uniformity vs Channel-Specific Cuts

* **Common Kinematic Thresholds:** Adopting identical kinematic cuts ($p_T > 20/10/5/7\text{ GeV}$, $40 < m_{Z_1} < 120\text{ GeV}$, $12 < m_{Z_2} < 120\text{ GeV}$) across all channels minimizes analysis complexity, prevents flavor-dependent selection biases, and simplifies systematic error modeling.
* **Unified Signal Mass Window:** The broad $[118, 130]\text{ GeV}$ mass window accommodates the wider $4e$ Crystal Ball resolution while fully capturing the narrow $4\mu$ Voigtian peak, ensuring unbiased cross-channel comparisons.
