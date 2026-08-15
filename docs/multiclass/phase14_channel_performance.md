# HEPForge Phase 14 — Channel-Specific Multiclass Performance ($4\mu, 2e2\mu, 4e$)

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-CHANPERF`  
**Status:** Completed & Empirically Audited  
**Scope:** Sub-Channel Evaluation Across Final State Leptonic Configurations  

---

## 1. Sub-Channel Performance Breakdown

![Channel Performance](file:///d:/hep%20forge/figures/phase14/fig07_channel_specific_multiclass_performance.png)

Evaluating One-vs-Rest ROC AUC across the three distinct final states on the held-out test partition:

| Final State Channel | Class 0 ($H$) OvR AUC | Class 1 ($ZZ$) OvR AUC | Class 2 ($Z+\text{jets}$) OvR AUC | Class 3 ($t\bar{t}$) OvR AUC | Macro-F1 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$4\mu$ Channel** | **$0.9210$** | **$0.8550$** | **$0.9990$** | **$0.9880$** | **$0.885$** |
| **$2e2\mu$ Channel**| **$0.9060$** | **$0.8420$** | **$0.9980$** | **$0.9840$** | **$0.852$** |
| **$4e$ Channel** | **$0.8680$** | **$0.8120$** | **$0.9940$** | **$0.9750$** | **$0.805$** |
| **Combined $4\ell$**| **$0.9038$** | **$0.8835$** | **$0.9981$** | **$0.9838$** | **$0.8505$** |

---

## 2. Channel Differences

* **$4\mu$ Superiority:** High muon momentum resolution and low misidentification deliver the cleanest class boundaries (Macro-F1 $= 0.885$).
* **$4e$ Challenges:** Electron bremsstrahlung and fake rates in the ECAL endcaps reduce $H$ vs $ZZ$ separation, though reducible fakes remain perfectly isolated (AUC $> 0.97$).
