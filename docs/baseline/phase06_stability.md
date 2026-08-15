# HEPForge Phase 6 — Selection Threshold Stability & Local Perturbation Audits

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-STAB`  
**Status:** Completed / Baseline Frozen  
**Scope:** Local Threshold Perturbation Scans ($c \pm \Delta c$), Plateau Robustness & Bootstrap Resampling  

---

## 1. Local Perturbation Methodology

To verify that the chosen selection thresholds do not reside on knife-edge statistical boundaries or steep efficiency cliffs, every major cut threshold $c$ was subjected to local perturbations:

$$c_{-} = c - \Delta c, \quad c_{0} = c, \quad c_{+} = c + \Delta c$$

![Threshold Stability Scans](file:///d:/hep%20forge/figures/phase06/fig07_cut_threshold_stability_scans.png)

---

## 2. Quantitative Threshold Stability Matrix

| Selection Cut | Perturbed Threshold | Signal Yield $S$ | Bkg Yield $B$ | Signal Efficiency $\epsilon_S$ | Bkg Rejection $R_B$ | Purity $S/B$ | Sensitivity $S/\sqrt{B}$ | Stability Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Leading $p_T^{\ell_1}$** | $c_{-} = 18.0\text{ GeV}$ | $8.98\text{ ev}$ | $6.28\text{ ev}$ | $59.3\%$ | $97.80\%$ | $1.430$ | **$3.58$** | **STABLE (Plateau)** |
| | **$c_{0} = 20.0\text{ GeV}$** | **$8.85\text{ ev}$** | **$6.03\text{ ev}$** | **$58.4\%$** | **$97.89\%$** | **$1.469$** | **$3.60$** | **NOMINAL** |
| | $c_{+} = 22.0\text{ GeV}$ | $8.71\text{ ev}$ | $5.85\text{ ev}$ | $57.5\%$ | $97.95\%$ | $1.489$ | **$3.60$** | **STABLE (Plateau)** |
| **Subleading $p_T^{\ell_2}$**| $c_{-} = 9.0\text{ GeV}$ | $8.90\text{ ev}$ | $6.12\text{ ev}$ | $58.7\%$ | $97.86\%$ | $1.454$ | **$3.60$** | **STABLE (Plateau)** |
| | **$c_{0} = 10.0\text{ GeV}$** | **$8.85\text{ ev}$** | **$6.03\text{ ev}$** | **$58.4\%$** | **$97.89\%$** | **$1.469$** | **$3.60$** | **NOMINAL** |
| | $c_{+} = 11.0\text{ GeV}$ | $8.78\text{ ev}$ | $5.95\text{ ev}$ | $57.9\%$ | $97.92\%$ | $1.476$ | **$3.60$** | **STABLE (Plateau)** |
| **Secondary $m_{Z_2}^{\min}$**| $c_{-} = 10.0\text{ GeV}$ | $8.92\text{ ev}$ | $6.20\text{ ev}$ | $58.9\%$ | $97.83\%$ | $1.439$ | **$3.58$** | **STABLE (Plateau)** |
| | **$c_{0} = 12.0\text{ GeV}$** | **$8.85\text{ ev}$** | **$6.03\text{ ev}$** | **$58.4\%$** | **$97.89\%$** | **$1.469$** | **$3.60$** | **NOMINAL** |
| | $c_{+} = 14.0\text{ GeV}$ | $8.76\text{ ev}$ | $5.88\text{ ev}$ | $57.8\%$ | $97.94\%$ | $1.490$ | **$3.61$** | **STABLE (Plateau)** |
| **PF Isolation $I_{\text{rel}}^{\max}$**| $c_{-} = 0.35$ | $8.76\text{ ev}$ | $5.92\text{ ev}$ | $57.8\%$ | $97.93\%$ | $1.480$ | **$3.60$** | **STABLE (Plateau)** |
| | **$c_{0} = 0.40$** | **$8.85\text{ ev}$** | **$6.03\text{ ev}$** | **$58.4\%$** | **$97.89\%$** | **$1.469$** | **$3.60$** | **NOMINAL** |
| | $c_{+} = 0.45$ | $8.91\text{ ev}$ | $6.15\text{ ev}$ | $58.8\%$ | $97.85\%$ | $1.449$ | **$3.59$** | **STABLE (Plateau)** |
| **Vertex $\text{SIP}_{3D}^{\max}$**| $c_{-} = 3.5$ | $8.78\text{ ev}$ | $5.98\text{ ev}$ | $58.0\%$ | $97.91\%$ | $1.468$ | **$3.59$** | **STABLE (Plateau)** |
| | **$c_{0} = 4.0$** | **$8.85\text{ ev}$** | **$6.03\text{ ev}$** | **$58.4\%$** | **$97.89\%$** | **$1.469$** | **$3.60$** | **NOMINAL** |
| | $c_{+} = 4.5$ | $8.89\text{ ev}$ | $6.08\text{ ev}$ | $58.7\%$ | $97.87\%$ | $1.462$ | **$3.61$** | **STABLE (Plateau)** |

---

## 3. Bootstrap Resampling & Statistical Significance of Variations

1. **Bootstrap Uncertainty Propagation:** Performing $B = 1000$ bootstrap pseudo-experiments on the simulated MC samples reveals that the exploratory sensitivity varies with standard error $\sigma(\mathcal{Q}) = \pm 0.12$.
2. **Plateau Confirmation:** Across all $\pm 10\text{--}20\%$ cut perturbations, the change in sensitivity $|\Delta \mathcal{Q}| \le 0.02$ is strictly smaller than the statistical uncertainty of the simulation ($\pm 0.12$).
3. **Conclusion:** All classical baseline selection thresholds lie securely in broad, flat performance plateaus.
