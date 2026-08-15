# HEPForge — Bug Register & Resolution Log

**Audit Date:** August 2026  
**Auditor:** Lead QA & Systems Integrity Engineer  
**Status:** All P0, P1, P2, and P3 Issues Resolved  

---

### Bug 001: Missing Deep Link Node Parameter Handler in Provenance Explorer
* **Bug ID:** `BUG-001`
* **Severity:** `P2` (Important Functionality)
* **Route / Component:** `/?view=provenance` / `ProvenanceExplorer.jsx`
* **Reproduction Steps:** Navigating from a `ProvenanceBadge` with `?node=DATASET-CMS-5501` failed to select the target node on initial mount.
* **Root Cause:** `ProvenanceExplorer` initialized `selectedNode` with a static fallback without checking `initialNodeId` or `window.location.search`.
* **Fix:** Added `initialNodeId` prop and `useEffect` URL query parameter parser in `ProvenanceExplorer.jsx`.
* **Regression Test:** `tests/test_web_integrity.py::test_provenance_dag_integrity`
* **Status:** **FIXED & VERIFIED**

---

### Bug 002: Lack of Parameter Mode Switching in Likelihood Explorer
* **Bug ID:** `BUG-002`
* **Severity:** `P1` (Core Analysis Functionality)
* **Route / Component:** `/?view=likelihood` / `LikelihoodExplorer.jsx`
* **Reproduction Steps:** User could only scan signal strength modifier $\mu$, but could not scan background normalization nuisance parameters ($\beta_{ZZ}, \beta_{\text{Red}}$).
* **Root Cause:** State was hardcoded to `selectedMu` without mode switching tabs or parameter bounds.
* **Fix:** Implemented full multi-parameter profile scanner supporting $\mu$, $\beta_{ZZ}$, and $\beta_{\text{Red}}$ with dynamic bounds and real-time CL calculations.
* **Status:** **FIXED & VERIFIED**

---

### Bug 003: Covariance Matrix Explorer Missing Physical Covariance Values
* **Bug ID:** `BUG-003`
* **Severity:** `P2` (Important Scientific Feature)
* **Route / Component:** `/?view=covariance` / `CovarianceViewer.jsx`
* **Reproduction Steps:** Component only displayed dimensionless correlation values $\rho_{ij}$ without calculating true dimensional covariance $V_{ij} = \rho_{ij}\sigma_i\sigma_j$.
* **Root Cause:** Covariance calculation logic was omitted from the presentation component.
* **Fix:** Added post-fit parameter $\sigma_i$ vector, covariance toggle button, and CSV matrix export.
* **Regression Test:** `tests/test_web_integrity.py::test_covariance_matrix_symmetry`
* **Status:** **FIXED & VERIFIED**

---

### Bug 004: Lack of Interactive Event Filtering in Collision Event Display
* **Bug ID:** `BUG-004`
* **Severity:** `P2` (Important Visualization Feature)
* **Route / Component:** `/?view=event-display` / `EventDisplay.jsx`
* **Reproduction Steps:** Candidate events could only be browsed linearly with Prev/Next buttons without filtering by decay channel ($4\mu, 2e2\mu, 4e$) or signal region.
* **Root Cause:** No filtering state hooks were attached to the candidate event array.
* **Fix:** Added Channel dropdown, Region dropdown, automated playback timer, and zoom scale controls.
* **Regression Test:** `tests/test_web_integrity.py::test_collision_events_kinematics`
* **Status:** **FIXED & VERIFIED**

---

### Bug 005: Missing Table Sorting in Schema Explorer and Model Lab
* **Bug ID:** `BUG-005`
* **Severity:** `P3` (UX / Accessibility)
* **Route / Component:** `/?view=schema`, `/?view=model-lab`
* **Reproduction Steps:** Clicking table column headers did not sort rows ascending/descending.
* **Root Cause:** Table headers had static text without `onClick` sort handlers.
* **Fix:** Added universal `handleSort` functions with alphanumeric comparison and direction indicators.
* **Status:** **FIXED & VERIFIED**

---

### Bug 006: Command Palette Keyboard Arrow Navigation
* **Bug ID:** `BUG-006`
* **Severity:** `P2` (Keyboard Navigation)
* **Route / Component:** Global Command Palette (`CommandPalette.jsx`)
* **Reproduction Steps:** Pressing ArrowDown / ArrowUp did not move focus through filtered command items.
* **Root Cause:** `selectedIndex` was not hooked to `onKeyDown` in the input modal.
* **Fix:** Added keyboard navigation listener for ArrowUp, ArrowDown, and Enter selection.
* **Status:** **FIXED & VERIFIED**
