# HEPForge Phase 16 — Classification Without Labels (CWoLa)

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-WEAK-16-CWOLA`  
**Status:** Completed & Empirically Integrated  
**Scope:** CWoLa Hunting Protocol and Signal Extraction Formalism  

---

## 1. CWoLa Theorem & Optimization

Under the CWoLa theorem (Metodiev et al., 2017), a classifier trained to distinguish mixed sample $M_1$ from mixed sample $M_2$ with labels $Y \in \{0, 1\}$ is monotonic to the optimal fully supervised Neyman-Pearson likelihood ratio:

$$\frac{p_{M_1}(\vec{x})}{p_{M_2}(\vec{x})} = \frac{(1 - \alpha_1) p_B(\vec{x}) + \alpha_1 p_S(\vec{x})}{(1 - \alpha_2) p_B(\vec{x}) + \alpha_2 p_S(\vec{x})} = \text{monotonic}\left( \frac{p_S(\vec{x})}{p_B(\vec{x})} \right)$$

![CWoLa Recovery](file:///d:/hep%20forge/figures/phase16/fig08_cwola_weakly_supervised_signal_recovery.png)
