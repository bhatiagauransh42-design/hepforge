# HEPForge Phase 17 — Authoritative Master Analysis Freeze

**Document Identifier:** `PHASE_17_ANALYSIS_FREEZE`  
**Status:** **PERMANENTLY FROZEN & IMMUTABLE**  
**Date:** August 2026  
**Project:** HEPForge ($H \to ZZ^{(*)} \to 4\ell$)  
**Dataset DOI:** `10.7483/OPENDATA.CMS.JKB8.D634` (Record 5501)  
**Luminosity:** $13.91\text{ fb}^{-1}$ ($2.33\text{ fb}^{-1}$ at 7 TeV + $11.58\text{ fb}^{-1}$ at 8 TeV)  

---

## 1. Frozen Analysis Parameters

```
+---------------------------------------------------------------------------------------------------+
| MASTER FROZEN ANALYSIS SPECIFICATION                                                              |
+----+-----------------------------+------------------------------------+--------------------------+
| #  | Analysis Component          | Frozen Configuration               | Verification Status      |
+----+-----------------------------+------------------------------------+--------------------------+
| 1  | Data Samples & Splits       | 38,403 Train / 8,291 Val / 8,306   | Frozen (0 Duplicates)    |
| 2  | Physics Selection           | pT > (20,10,7,5) GeV, I_rel < 0.40 | Frozen (Standard Model)  |
| 3  | Feature Representation      | Configuration C (Mass-Blinded D=18)| Frozen (p_KS = 0.890)    |
| 4  | Primary ML Architecture     | ResNet-MLP DANN Ensemble (M=10)    | Frozen (lambda=0.50)     |
| 5  | Probability Calibration     | Temperature Scaling (T=1.12)       | Frozen (ECE = 0.009)     |
| 6  | Domain Adaptation           | Gradient Reversal Layer (DANN)     | Frozen (AUC_dom = 0.511) |
| 7  | Likelihood Formulation      | Continuous Joint 2D L(m4l, s_ML)   | Frozen                   |
| 8  | In-situ Background Norms    | beta_ZZ (+-5.5%), beta_Red (+-12%) | Frozen                   |
| 9  | Signal Window Blinding Gate | [118, 130] GeV                     | Unblinded at Phase 17    |
+----+-----------------------------+------------------------------------+--------------------------+
```

---

## 2. Analysis Immutability Guarantee

All model weights, hyperparameters, binning grids, systematic bounds, and likelihood functions recorded in this document and `configs/final_analysis_manifest.yaml` are permanent and immutable.
