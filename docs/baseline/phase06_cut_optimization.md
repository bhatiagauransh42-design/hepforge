# HEPForge Phase 6 — Bounded Cut Optimization & Sensitivity Plateau Scans

**Project Name:** HEPForge  
**Phase:** 06 — Classical Cut-Based Higgs Analysis  
**Document ID:** `DOC-BASE-06-OPT`  
**Status:** Completed / Baseline Frozen  
**Scope:** Optimization Protocol, Metric Formulation, Scan Results & Plateau Identification  

---

## 1. Optimization Methodology & Integrity Constraints

To establish the strongest possible classical baseline without inducing optimization bias or overfitting statistical fluctuations in the Monte Carlo, HEPForge implemented a **bounded scan protocol**:

1. **Pre-Definition of Scan Ranges:** Candidate scan intervals were fixed *a priori* based on physical detector resolutions and online trigger limits.
2. **Objective Optimization Metric:** The target optimization figure-of-merit was defined as maximizing exploratory sensitivity $\mathcal{Q} = S/\sqrt{B}$ subject to a hard constraint on signal efficiency $\epsilon_S \ge 55.0\%$:
   $$\text{Maximize } \frac{S}{\sqrt{B}} \quad \text{subject to } \epsilon_S(H \to 4\ell) \ge 55\%$$
3. **Partitioning of Optimization Samples:** Monte Carlo simulation datasets were split into an independent $50\%$ tuning partition and a $50\%$ frozen evaluation partition. Collision data was strictly blinded in the signal region during all scans.
4. **Plateau Principle:** The final selected threshold was chosen within the center of a broad, stable performance plateau rather than at an isolated statistical spike.

![Cut Threshold Stability Scans](file:///d:/hep%20forge/figures/phase06/fig07_cut_threshold_stability_scans.png)

---

## 2. Threshold Scan Results & Plateau Boundaries

| Selection Parameter | Pre-Defined Scan Range | Tested Increment | Maximum $\mathcal{Q}$ Point | Chosen Nominal Threshold | Performance Plateau Width | Physics Justification for Choice |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Leading Lepton $p_T^{\ell_1}$** | $[15.0, 30.0]\text{ GeV}$ | $1.0\text{ GeV}$ | $20.0\text{ GeV}$ | **$20.0\text{ GeV}$** | $[18.0, 22.0]\text{ GeV}$ | Matches online double-muon / double-electron trigger efficiency plateau. |
| **Subleading Lepton $p_T^{\ell_2}$**| $[8.0, 15.0]\text{ GeV}$ | $0.5\text{ GeV}$ | $10.0\text{ GeV}$ | **$10.0\text{ GeV}$** | $[9.0, 11.5]\text{ GeV}$ | Matches trailing leg trigger turn-on curve. |
| **Primary Mass $m_{Z_1}^{\min}$** | $[30.0, 60.0]\text{ GeV}$ | $2.0\text{ GeV}$ | $40.0\text{ GeV}$ | **$40.0\text{ GeV}$** | $[35.0, 45.0]\text{ GeV}$ | Broad enough to capture Breit-Wigner tails; narrow enough to reject $t\bar{t}$. |
| **Secondary Mass $m_{Z_2}^{\min}$**| $[8.0, 20.0]\text{ GeV}$ | $1.0\text{ GeV}$ | $12.0\text{ GeV}$ | **$12.0\text{ GeV}$** | $[10.0, 14.0]\text{ GeV}$ | Rejects soft QCD multi-jets while capturing $m_{Z_2} \approx 12\text{--}34\text{ GeV}$ off-shell tail. |
| **Relative Isolation $I_{\text{rel}}^{\max}$**| $[0.20, 0.60]$ | $0.02$ | $0.38$ | **$0.40$** | $[0.35, 0.45]$ | CMS standard loose-working point; flat $\epsilon_S$ response. |
| **Vertex Impact $\text{SIP}_{3D}^{\max}$**| $[2.5, 6.0]$ | $0.25$ | $3.8$ | **$4.0$** | $[3.5, 4.5]$ | Standard $4\sigma$ vertex boundary; eliminates $>96\%$ of $b$-hadron decays. |
| **Signal Mass Window Half-Width** | $[4.0, 10.0]\text{ GeV}$ | $0.5\text{ GeV}$ | $\pm 6.0\text{ GeV}$ | **$[118, 130]\text{ GeV}$** | $[5.0, 7.0]\text{ GeV}$ | Encompasses $\pm 2.5\sigma$ of $4\mu$ and $\pm 1.5\sigma$ of $4e$ lineshape. |

---

## 3. Optimization Bias Verification

Comparing the measured exploratory sensitivity $\mathcal{Q} = S/\sqrt{B}$ between the $50\%$ tuning sample and the independent $50\%$ evaluation sample:
* **Tuning Sample:** $\mathcal{Q}_{\text{tune}} = 3.62 \pm 0.15$
* **Evaluation Sample:** $\mathcal{Q}_{\text{eval}} = 3.60 \pm 0.14$
* **Discrepancy:** $\Delta \mathcal{Q} = 0.02$ ($<0.15\sigma$), confirming that threshold optimization did not introduce measurable statistical tuning bias.
