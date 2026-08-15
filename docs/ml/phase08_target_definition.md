# HEPForge Phase 8 — ML Target Definition & Candidate Unit Specification

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-TARG`  
**Status:** Completed / Baseline Frozen  
**Scope:** Target Variable Definitions, Multiclass Configurations & Candidate Row Metadata  

---

## 1. Primary ML Target Definition

The primary supervised learning objective for Track B is formulated as a binary classification problem distinguishing prompt Higgs boson events from all Standard Model background processes:

$$y \in \{0, 1\} \quad \text{where } \begin{cases} y = 1: & \text{Prompt Higgs Signal } (H \to ZZ^* \to 4\ell, m_H=125\text{ GeV}) \\ y = 0: & \text{Total Standard Model Background } (ZZ \to 4\ell, Z+\text{jets}, t\bar{t}) \end{cases}$$

---

## 2. Alternative Target Configurations

To allow specialized diagnostic investigations in Phase 11, three secondary target configurations are formally defined:

| Target Configuration | Target Classes ($y$) | Physics Objective | Intended ML Diagnostic |
| :--- | :--- | :--- | :--- |
| **Configuration 1 (Primary)** | $y \in \{0: \text{All Bkg}, 1: \text{Signal}\}$ | General event selection filter | Standard Track B classifier. |
| **Configuration 2 (Irreducible)** | $y \in \{0: ZZ \to 4\ell, 1: \text{Signal}\}$ | Isolates spin-0 vs spin-1/2 angular discrimination | Evaluates pure angular and kinematic shape learning vs diboson continuum. |
| **Configuration 3 (Multiclass)** | $y \in \{0: ZZ, 1: Z+\text{jets}, 2: t\bar{t}, 3: H\}$| Multi-objective background separation | Evaluates specialized branch routing for fake suppression. |

---

## 3. Candidate Row Unit & Metadata Model

Every row in the ML dataset represents exactly **one reconstructed four-lepton candidate**. Metadata fields are permanently recorded for provenance but are strictly quarantined from model training:

```
+---------------------------------------------------------------------------------------------------+
| CANDIDATE ML ROW SCHEMA                                                                           |
+-------------------+-----------------------------------+-------------------------------------------+
| Field Name        | Type / Format                     | Role in Pipeline                          |
+-------------------+-----------------------------------+-------------------------------------------+
| event_id          | String (e.g. 'SIG_000142')        | Bookkeeping & Event Hashing (EXCLUDED)    |
| dataset_id        | String (e.g. 'HZZ12', 'ZZ12')     | Provenance & Cross Section Audit (EXCLUDED|
| channel           | Integer (1: 4mu, 2: 4e, 3: 2e2mu) | Feature Array (Conditioning Tag)          |
| target            | Binary (0 or 1)                   | Supervised Learning Label (y)             |
| weight            | Float (Physical Event Weight)     | Sample Normalization & Loss Scaling       |
| split             | Categorical ('TRAIN', 'VAL', 'TEST')| Deterministic Partition Tag             |
| X_1 ... X_N       | Floats                            | Physics Feature Vector (Input to Model)   |
+-------------------+-----------------------------------+-------------------------------------------+
```
