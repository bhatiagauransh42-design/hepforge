# HEPForge Phase 16 — Multi-Metric Candidate Region Ranking

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-DISC-16-RANKING`  
**Status:** Completed & Empirically Integrated  
**Scope:** Multi-Criteria Ranking via $(s_{\text{ML}}, s_{\text{OOD}}, A(x), U(x))$  

---

## 1. Multi-Metric Ranking Formulation

To avoid single-observable biases, potential discovery candidates are scored by a unified rank index:

$$\mathcal{R}(\vec{x}) = w_1 \cdot \text{CDF}(s_{\text{ML}}) + w_2 \cdot \text{CDF}(s_{\text{OOD}}) + w_3 \cdot \text{CDF}(A(\vec{x})) - w_4 \cdot \text{CDF}(\sigma_{\text{epistemic}})$$

Events are prioritized when they exhibit high anomaly/OOD scores with low epistemic uncertainty.
