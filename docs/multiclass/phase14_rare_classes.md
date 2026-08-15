# HEPForge Phase 14 — Rare Background Process Discrimination & Treatment

**Project Name:** HEPForge  
**Phase:** 14 — Multiclass Physics Classification, Background Decomposition & Rare-Process Discrimination  
**Document ID:** `DOC-MULTI-14-RARE`  
**Status:** Completed & Empirically Audited  
**Scope:** Statistical Handling of Rare Processes ($Z+\text{jets}$ at $4.2\%$, Triboson $VVV$, Rare Tops)  

---

## 1. Rare Process Demographics

* **$Z + \text{jets}$ (Fake Leptons):** Represents $4.2\%$ of reconstructed 4-lepton events ($N_{\text{test}} = 350$).
* **Rare Triboson ($ZZZ, WWZ$) & $t\bar{t}Z$:** Contribute $<0.5\%$ of inclusive 4-lepton rate.

---

## 2. Quantitative Rare Process Treatment Comparison

| Rare Class Handling Strategy | $Z+\text{jets}$ Identification Recall | Prompt Signal Purity | Macro-F1 | Likelihood Stability |
| :--- | :--- | :--- | :--- | :--- |
| **Separate Independent Class** | **$81.5\%$** | **$76.5\%$** | **$0.8505$** | Stable |
| **Merged into Aggregate Reducible**| $78.2\%$ | $76.2\%$ | $0.8410$ | Highly Stable |
| **Aggressive Oversampling ($5\times$)** | $92.4\%$ | $68.2\%$ (Signal Contaminated) | $0.7920$ | Unstable Spikes |

---

## 3. Conclusions on Rare Processes

Treating $Z+\text{jets}$ as a distinct class with focal loss regularized training achieves $81.5\%$ recall without contaminating signal purity, whereas aggressive artificial oversampling corrupts the signal category.
