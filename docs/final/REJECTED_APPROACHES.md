# HEPForge — Detailed Analysis of Rejected Approaches

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DOC-FINAL-17-REJECTED`  
**Status:** Completed & Audited  
**Scope:** Deep-Dive into Rejected Methodologies, Failure Modes & Scientific Lessons Learned  

---

## 1. Inventory of Rejected Methods

| Rejected Methodology | Proposed Function | Failure Mode / Disqualification Reason | Scientific Lesson Learned |
| :--- | :--- | :--- | :--- |
| **Direct Mass Training** | S/B Optimization | Fabricates artificial delta-peaks in background ($p_{\text{KS}}=0.000$)| Mass blinding is mandatory for resonant discovery |
| **Quantile Mapping Score Shift**| Data/MC Correction| Violates multiclass probability simplex sum ($\sum P_k \neq 1$)| In-architecture DANN is superior to ad-hoc post-processing |
| **Aggressive SMOTE Oversampling**| Class Balancing | Distorts prompt lepton isolation distributions in fakes | Loss reweighting (Focal Loss) preserves physical distributions |
| **Single-Pass MC Dropout** | Epistemic Uncertainty| High variance across random seeds, weak error correlation ($r=0.54$)| Deep Ensembles provide superior calibration and stability |
| **High-Dim Flow Anomaly Density**| Anomaly Detection | Volume singularities in high dimensions flag physical core events | Geometric bottleneck autoencoders avoid volume singularities |
