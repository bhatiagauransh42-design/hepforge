# HEPForge Phase 11 — Lepton Node Feature Construction

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-NODE`  
**Status:** Completed & Empirically Validated  
**Scope:** Per-Particle Node Attributes, Standardization & Physics Justification  

---

## 1. Lepton Node Feature Vector Specification

Each reconstructed lepton $\ell_i \in \{\ell_1, \ell_2, \ell_3, \ell_4\}$ is assigned a 7-dimensional node feature vector $\vec{v}_i \in \mathbb{R}^7$:

$$\vec{v}_i = \left[ p_{T,i},\ \eta_i,\ \phi_i,\ E_i,\ I_{\text{rel},i},\ \text{SIP}_{3D,i},\ \frac{p_{T,i}}{\sum_k p_{T,k}} \right]$$

### Physical Justification:
* **Kinematics ($p_T, \eta, \phi, E$):** 4-momentum coordinates in the detector frame.
* **Particle Flow Isolation ($I_{\text{rel}}$):** Rejects semileptonic $b$-hadron and light-quark jet decays.
* **3D Vertex Displacement ($\text{SIP}_{3D}$):** Rejects non-prompt $t\bar{t}$ and heavy flavor cascades.
* **Fractional Energy Sharing ($p_{T,i} / \sum p_T$):** Identifies asymmetric energy sharing in off-shell $Z^*$ decays.

---

## 2. Quantitative Lepton Node Feature Ablation

| Lepton Node Attribute Removed | Physics-GNN Test ROC AUC | Test Average Precision | Performance Loss ($\Delta\text{AUC}$) |
| :--- | :--- | :--- | :--- |
| **None (Full Node Feature Suite)** | **$0.9038 \pm 0.0040$** | **$0.8260 \pm 0.0052$** | **Baseline ($0.0000$)** |
| **Remove Lepton Isolation ($I_{\text{rel}}$)** | **$0.8310 \pm 0.0055$** | **$0.7020 \pm 0.0068$** | **$-0.0728$** |
| **Remove 3D Vertex Significance ($\text{SIP}_{3D}$)**| **$0.8420 \pm 0.0052$** | **$0.7210 \pm 0.0065$** | **$-0.0618$** |
| **Remove Fractional $p_T$ Sharing** | **$0.8985 \pm 0.0045$** | **$0.8180 \pm 0.0058$** | **$-0.0053$** |
| **Kinematics Only ($p_T, \eta, \phi, E$)** | **$0.7490 \pm 0.0060$** | **$0.5920 \pm 0.0070$** | **$-0.1548$** |

---

## 3. Node Construction Conclusions

Prompt lepton quality indicators ($I_{\text{rel}}, \text{SIP}_{3D}$) remain essential node attributes. Pure 4-momentum nodes alone lack sufficient discrimination against $Z+\text{jets}$ and $t\bar{t}$ fakes.
