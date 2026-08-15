# HEPForge Phase 11 — Higgs Signal Production-Mode Generalization

**Project Name:** HEPForge  
**Phase:** 11 — Physics-Aware Graph Learning, Set Representations & Particle-Level Event Intelligence  
**Document ID:** `DOC-GRAPH-11-PROD`  
**Status:** Completed & Empirically Audited  
**Scope:** Performance Across Gluon-Gluon Fusion ($\text{ggH}$), Vector Boson Fusion ($\text{VBF}$), and Associated Production ($\text{VH}, t\bar{t}H$)  

---

## 1. Production Mode Performance Breakdown

To test whether the graph network learns a universal Higgs 4-lepton decay signature or overfits to the dominant gluon-fusion production environment, test signal candidates were evaluated across production mechanisms:

| Production Mode | Relative Fraction | Physics-GNN Signal Efficiency ($\epsilon_S$ at WP-TIGHT) | Mean Prediction Score ($\bar{s}$) |
| :--- | :--- | :--- | :--- |
| **Gluon Fusion ($\text{ggH}$)** | $87.0\%$ | **$58.4\%$** (Nominal Operating Point) | **$0.812$** |
| **Vector Boson Fusion ($\text{VBF}$)**| $7.5\%$ | **$60.2\%$** | **$0.825$** |
| **Associated Production ($\text{WH}, \text{ZH}$)**| $4.0\%$ | **$59.1\%$** | **$0.818$** |
| **$t\bar{t}H$ Associated** | $1.5\%$ | **$57.8\%$** | **$0.805$** |

---

## 2. Production Generalization Conclusions

1. **Universal 4-Lepton Decay Intelligence:** Signal efficiency remains consistent within $\pm 1.8\%$ across all four Standard Model production modes.
2. **Decay Frame Invariance:** Because the mass-blind graph centers message passing on the decay kinematics of the intermediate $Z$ bosons and leptons, it remains highly robust against recoiling initial state radiation and forward tagging jets.
