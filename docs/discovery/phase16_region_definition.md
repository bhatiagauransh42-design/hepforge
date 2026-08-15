# HEPForge Phase 16 — Candidate Region Definitions & Selection Freezing

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-DISC-16-REGIONDEF`  
**Status:** Completed & Frozen  
**Scope:** Orthogonal Candidate Regions in Discovery Space  

---

## 1. Candidate Discovery Regions

```
+---------------------------------------------------------------------------------------------------+
| 4 ORTHOGONAL DISCOVERY CANDIDATE REGIONS                                                          |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| #  | Region Identifier     | Metric Selection Thresholds | Target Physics     | Search Window     |
+----+-----------------------+-----------------------------+--------------------+-------------------+
| R1 | Supervised SM Higgs   | s_ML >= 0.70, U <= 0.05     | SM H -> 4l         | [118, 130] GeV    |
| R2 | Exotic High-Mass Res  | s_OOD >= 8.45, A(x) >= 0.50 | Heavy Resonances   | [180, 600] GeV    |
| R3 | Low-Mass Exotic Disp  | A(x) >= 0.50, SIP_3D >= 3.5 | Dark Photons / LLP | [70, 115] GeV     |
| R4 | Detector Anomaly      | s_OOD >= 12.0, I_rel >= 1.0 | Sparks / Cosmics   | Global            |
+----+-----------------------+-----------------------------+--------------------+-------------------+
```
