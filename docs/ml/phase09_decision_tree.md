# HEPForge Phase 9 — Shallow Decision Tree Baseline & Physical Rule Extraction

**Project Name:** HEPForge  
**Phase:** 09 — Interpretable Machine Learning Baselines & Model Validation  
**Document ID:** `DOC-ML-09-TREE`  
**Status:** Completed / Empirically Validated  
**Scope:** Constrained Decision Trees (Depth 4), Physics Split Mapping & Rule Extraction  

---

## 1. Constrained Decision Tree Topology

To build a fully interpretable non-linear baseline whose decision structure can be directly audited by physicists, an axis-aligned decision tree was trained with max depth $d = 4$ and minimum leaf size $N_{\text{leaf}} = 50$:

![Decision Tree Topology](file:///d:/hep%20forge/figures/phase09/fig03_decision_tree_topology_cuts.png)

---

## 2. Machine-Discovered Split Rules vs Classical Cuts

| Hierarchy Level | Discovered Feature Split | ML Threshold | Physics Analogue in Classical Baseline | Direct Comparison & Physics Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Root Node (Depth 0)** | **`rel_iso_l1`** | $\le 0.124$ | $I_{\text{rel}} < 0.40$ | Tree places root cut tighter than classical loose cut, immediately eliminating $>80\%$ of QCD semileptonic fakes. |
| **Level 1 (Depth 1)** | **`sip3d_l1`** | $\le 2.450$ | $\text{SIP}_{3D} < 4.0$ | Tree tightens impact parameter to isolate non-displaced prompt leptons. |
| **Level 2 (Depth 2)** | **`cos_theta_star`** | $|\cos\theta^*| \le 0.640$| **NONE (Unused in Track A)** | **Machine discovers central production cut**, exploiting the isotropic spin-0 decay to suppress forward $q\bar{q} \to ZZ$ continuum. |
| **Level 3 (Depth 3)** | **`scaled_pt_l1`** | $\ge 0.285$ | $p_T^{\ell_1} > 20\text{ GeV}$ | Tree identifies fractional energy sharing ($p_T^{\ell_1} / m_{4\ell} \ge 28.5\%$) rather than a static unscaled threshold. |

---

## 3. Decision Tree Performance & Interpretability Takeaways

* **Test ROC AUC:** **$0.742 \pm 0.006$** (outperforming linear logistic regression by $+0.021$).
* **Test Average Precision:** **$0.582 \pm 0.007$**.
* **Interpretability:** The decision tree autonomously rediscovers the core logic of the classical analysis while discovering the new central angular cut on $\cos\theta^*$.
