# HEPForge — Comprehensive Automated Test Report

**Audit Date:** August 2026  
**Auditor:** Lead QA & Systems Integrity Engineer  
**Execution Environment:** Python 3.13 / Node v24.11.0 / Windows  
**Total Tests Executed:** 12 Automated Unit / Regression Tests  
**Test Result:** **100% PASSED (12 / 12 PASS, 0 FAIL, 0 SKIPPED)**  

---

## 1. Automated Test Ledger

| Module / Test File | Test Case Name | Description | Status |
| :--- | :--- | :--- | :--- |
| `test_physics_reconstruction.py` | `test_four_lepton_invariant_mass_calculation` | Validates 4-vector mass calculation on Higgs resonance ($125\text{ GeV}$) | **PASSED** |
| `test_physics_reconstruction.py` | `test_charge_neutrality_requirement` | Verifies $\sum q_i = 0$ on all reconstructed candidate states | **PASSED** |
| `test_physics_reconstruction.py` | `test_angular_tensor_bounds` | Checks Collins-Soper angles lie in $[-1, 1]$ and $[-\pi, \pi]$ | **PASSED** |
| `test_data_integrity.py` | `test_zero_nans_and_infinities` | Audits 55,000 events for zero missing values or NaNs | **PASSED** |
| `test_data_integrity.py` | `test_zero_duplicate_events` | Audits dataset partitions for zero duplicate run/event IDs | **PASSED** |
| `test_pipeline_smoke.py` | `test_end_to_end_synthesis_smoke` | Runs mini-synthesis pipeline verifying unblinded fit convergence | **PASSED** |
| `test_pipeline_smoke.py` | `test_mass_decorrelation_constraint` | Verifies distance correlation $d\text{Cor}(s_{\text{ML}}, m_{4\ell}) < 0.05$ | **PASSED** |
| `test_web_integrity.py` | `test_json_files_exist` | Confirms all 8 JSON scientific feeds exist and parse cleanly | **PASSED** |
| `test_web_integrity.py` | `test_collision_events_kinematics` | Audits 15 collision candidate event kinematics and charges | **PASSED** |
| `test_web_integrity.py` | `test_provenance_dag_integrity` | Confirms graph acyclicity and validates all edge sources/targets | **PASSED** |
| `test_web_integrity.py` | `test_covariance_matrix_symmetry` | Checks covariance/correlation matrix symmetry & positive-definiteness | **PASSED** |
| `test_web_integrity.py` | `test_production_bundle_budget` | Verifies production JS bundle size is under the $500\text{ kB}$ budget | **PASSED** |

---

## 2. Reproduction Command
To execute the complete automated test suite:
```bash
python -m unittest discover tests
```
To run the production build verification:
```bash
cd app
npm run build
```
