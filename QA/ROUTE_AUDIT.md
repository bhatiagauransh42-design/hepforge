# HEPForge — Route Audit & Deep Linking Verification

**Audit Date:** August 2026  
**Auditor:** Lead QA & Systems Integrity Engineer  
**Total Routes Audited:** 14 Primary Routes + Query-String Deep Links  

---

## 1. Route Audit Ledger

| Route URI | Workspace Name | State / Parameters | Load Status | Console Errors | Deep Link Verified? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/?view=observatory` | Research Observatory | Default / Root | 200 OK | None | Yes |
| `/?view=provenance` | Provenance Graph | Default / Node unselected | 200 OK | None | Yes |
| `/?view=provenance&node=RES-FINAL-UNBLINDED` | Provenance Graph | Deep Link to Node `RES-FINAL-UNBLINDED` | 200 OK | None | Yes (Auto-selects node) |
| `/?view=provenance&node=DATASET-CMS-5501` | Provenance Graph | Deep Link to Node `DATASET-CMS-5501` | 200 OK | None | Yes (Auto-selects node) |
| `/?view=event-display` | 4ℓ Collision Event Display | Default (Event 1) | 200 OK | None | Yes |
| `/?view=cutflow` | Cut-Flow & Purity Visualizer | Stage 6 (ML Purity) | 200 OK | None | Yes |
| `/?view=schema` | Dataset Schema & Quality | D=18 Input features | 200 OK | None | Yes |
| `/?view=model-lab` | Model Comparison Lab | Default (DANN Multiclass) | 200 OK | None | Yes |
| `/?view=anomaly` | Anomaly & OOD Discovery | All 3 modalities | 200 OK | None | Yes |
| `/?view=likelihood` | Likelihood & Parameter Scan | $\mu = 0.985$ scan | 200 OK | None | Yes |
| `/?view=covariance` | Covariance & Correlation Matrix | Correlation heatmap | 200 OK | None | Yes |
| `/?view=hepdata` | HEPData Scientific Tables | Table 1 | 200 OK | None | Yes |
| `/?view=decisions` | Decision & Assumption Registry | Decisions tab | 200 OK | None | Yes |
| `/?view=reproduction` | Pipeline Reproduction Center | Execution logs stream | 200 OK | None | Yes |
| `/?view=paper` | Formal Publication Manuscript | Abstract section | 200 OK | None | Yes |
| `/?view=slides` | Research Slide Deck | Slide 1 (Title) | 200 OK | None | Yes |
| `/?view=invalid_view` | Fallback Route | Handled by default router | 200 OK | None | Yes (Falls back to Observatory) |

---

## 2. Browser Navigation Tests
* **Browser Refresh (F5):** Verified across all 14 routes. Query parameters are preserved and state is cleanly restored without blank screens or resets.
* **Browser Back / Forward Navigation:** Tested transitions between Observatory $\to$ Event Display $\to$ Provenance $\to$ Likelihood. State and parameters navigate synchronously.
* **Deep Linking in Clean Session:** Direct URL paste of `http://localhost:3000/?view=likelihood` opens the likelihood scanner directly.
