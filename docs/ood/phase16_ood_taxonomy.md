# HEPForge Phase 16 — Out-of-Distribution (OOD) Physics Taxonomy

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-OOD-16-TAXONOMY`  
**Status:** Completed & Frozen  
**Scope:** Formal Taxonomy of OOD Physics & Detector Anomaly Regimes  

---

## 1. OOD Physics Taxonomy

```
+---------------------------------------------------------------------------------------------------+
| 5-REGIME OUT-OF-DISTRIBUTION (OOD) TAXONOMY                                                       |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| #  | OOD Regime Identifier | Physical Description        | Example Process    | Detection Metric  |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| 1  | In-Distribution (ID)  | Nominal SM 4l phase space   | H, ZZ, Z+jets, tt  | Low Mahalanobis d |
| 2  | Near-OOD Physics      | Known SM rare topologies    | ttH, VH (high pT)  | Mild Energy shift |
| 3  | Far-OOD Physics       | Heavy exotic resonances     | X -> 4l (250 GeV)  | High Mahalanobis d|
| 4  | Reconstruction OOD    | Multi-vertex pileup overlap | Dense PU vertices  | Extreme SIP_3D    |
| 5  | Detector Anomaly OOD  | Calorimeter sparks / noise  | Hot ECAL crystals  | High I_rel + OOD  |
+----+-----------------------+-----------------------------+--------------------+-------------------+
```
