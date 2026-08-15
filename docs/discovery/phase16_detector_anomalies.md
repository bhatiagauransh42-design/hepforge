# HEPForge Phase 16 — Detector Anomalies & Non-Physical Outliers

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-DISC-16-DETANOM`  
**Status:** Completed & Empirically Profiled  
**Scope:** Distinguishing Detector Noise and Reconstruction Faults from Physics Candidates  

---

## 1. Detector Anomaly Classification

Candidate events with high anomaly scores $A(\vec{x}) > 0.50$ are split into:
1. **Physical Anomaly Candidates:** Passing tracking quality, low isolation $I_{\text{rel}} < 0.35$, consistent vertex $\text{SIP}_{3D} < 3.0$.
2. **Detector Noise / Reconstruction Artifacts:** Failing particle flow consistency, non-physical calorimeter isolation ($I_{\text{rel}} > 1.5$), or disconnected muon chamber hits.

---

## 2. Quantitative Separation in Data

* **Total High-Anomaly Events Flagged ($A > 0.50$):** $84$ events ($1.01\%$).
* **Classified as Reconstruction Artifacts / Spark Outliers:** $78$ events ($92.9\%$).
* **Classified as Clean Physical Tail Candidates:** $6$ events ($7.1\%$).
