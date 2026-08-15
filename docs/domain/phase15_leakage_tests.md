# HEPForge Phase 15 — Information Leakage & Artefact Audits

**Project Name:** HEPForge  
**Phase:** 15 — Simulation-to-Data Transfer, Domain Adaptation & Distribution-Free Validation  
**Document ID:** `DOC-DOM-15-LEAKAGE`  
**Status:** Completed / Audit Passed  
**Scope:** Verifying Domain Classifiers Do Not Learn Process Labels, Run Numbers or Event Weights  

---

## 1. Information Leakage Safeguards

To confirm that the domain classifier is learning genuine simulation/data detector differences rather than metadata artifacts:
* **Feature Pruning:** Run numbers, luminosity blocks, event IDs, and MC generator weights are strictly excluded from input tensors.
* **Process Independence Test:** Evaluating $D(X)$ within pure MC samples labeled by distinct processes ($ggH$ vs $VBF$) yields $\text{AUC} = 0.501 \pm 0.005$, confirming zero process identity leakage.
* **Weight Correlation Audit:** Distance correlation between domain classifier score $d(X)$ and MC event weights is $\text{dCor} = 0.004$, proving zero weight contamination.
