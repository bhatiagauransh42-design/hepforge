# HEPForge Phase 4 — Physics Object Reconstruction Specification

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-SPEC`  
**Status:** Completed / Empirically Validated  
**Scope:** Complete Reconstruction Pipeline Architecture, Data Hierarchy & Provenance Protocol  

---

## 1. Executive Reconstruction Hierarchy

The HEPForge reconstruction pipeline transforms raw and calibrated CMS Open Data event trees into structured physics candidate objects according to a strict multi-tier hierarchy:

```
+---------------------------------------------------------------------------------------------------+
| 1. RAW / CALIBRATED EVENT RECORD (Collision Data or Monte Carlo Simulation)                       |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
| 2. INDIVIDUAL LEPTON CANDIDATES (Global/Tracker Muons, GSF Electrons)                             |
|    - 4-momentum (pT, eta, phi, E, mass)                                                           |
|    - Particle Flow Relative Isolation (I_rel < 0.40)                                              |
|    - 3D Impact Parameter Significance (SIP_3D < 4.0)                                              |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
| 3. SELECTED QUALITY LEPTONS (Passing kinematic fiducial bounds & baseline quality)                 |
|    - Muons: pT > 5 GeV, |eta| < 2.4                                                               |
|    - Electrons: pT > 7 GeV, |eta| < 2.5                                                           |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
| 4. OPPOSITE-SIGN SAME-FLAVOUR (OSSF) PAIRS (Dilepton Candidates: mu+mu-, e+e-)                     |
|    - Invariant mass m_ll = sqrt((p1 + p2)^2)                                                      |
|    - Delta m_Z = |m_ll - m_Z|                                                                     |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
| 5. INTERMEDIATE Z BOSON PAIRING (Z1 and Z2 Selection)                                             |
|    - Z1: OSSF pair with invariant mass closest to nominal m_Z (40 < m_Z1 < 120 GeV)               |
|    - Z2: Remaining disjoint OSSF pair (12 < m_Z2 < 120 GeV)                                       |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
| 6. FOUR-LEPTON / HIGGS CANDIDATE (Event-Level Candidate Object)                                   |
|    - Four-momentum p_4l = p_Z1 + p_Z2, Invariant mass m_4l                                        |
|    - Production & Helicity Angles: cos(theta*), Phi, cos(theta_1), cos(theta_2), Phi_1            |
|    - Candidate Disambiguation & Provenance Registration                                           |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Object Provenance & Traceability

Every reconstructed object maintains an unbroken, bidirectional pointer reference back to its constituent sub-objects and parent event record:

1. **`LeptonCandidate`:** Encapsulates original detector collection indices, tracking hit quality ($\chi^2/\text{ndof}$), calorimeter cluster energy, isolation sums, and primary vertex impact parameters.
2. **`DileptonCandidate`:** Stores explicit references to `(l1, l2)` lepton objects, flavour tag, charge neutrality verification, and relativistic 4-vector sum.
3. **`FourLeptonCandidate`:** Stores explicit references to `(z1, z2)` pairs, constituent leptons `[l1, l2, l3, l4]` sorted by $p_T$, channel classification ($4\mu, 4e, 2e2\mu$), and calculated angular observables.
4. **`EventProvenance`:** Records parent dataset filename, collision run number, event ID, luminosity section, and generator weight (for MC).

---

## 3. Implementation Code References

The reconstruction specification is fully operationalized and verified in the following codebase modules:
* [src/reconstruction/reconstruction_engine.py](file:///d:/hep%20forge/src/reconstruction/reconstruction_engine.py) — Core object classes and reconstruction logic.
* [src/reconstruction/event_debugger.py](file:///d:/hep%20forge/src/reconstruction/event_debugger.py) — Scientific event-level debugger.
* [src/reconstruction/independent_validator.py](file:///d:/hep%20forge/src/reconstruction/independent_validator.py) — Independent numerical validation and unit test suite.
* [src/reconstruction/phase04_reconstruction_study.py](file:///d:/hep%20forge/src/reconstruction/phase04_reconstruction_study.py) — Empirical study and figure generation.
