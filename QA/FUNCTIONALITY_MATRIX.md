# HEPForge — QA Functionality Matrix

**Audit Date:** August 2026  
**Auditor:** Lead QA & Systems Integrity Engineer  
**Standard:** Physics-Safe Collider Analysis Workstation & Research OS  

---

| Feature | Route | UI Element | Expected Behaviour | Actual Behaviour | Status | Severity | Fixed |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Research Observatory Home** | `/?view=observatory` | Scorecard Cards | Displays $\hat{\mu} = 0.985$, $Z_{\text{obs}} = 3.820\sigma$, Roadmap | Renders live data from `observatory_data.json` | WORKING | - | YES |
| **17-Phase Roadmap Links** | `/?view=observatory` | Phase Cards (1–17) | Clicks open detailed phase summaries / audits | Opens phase detail cards and links | WORKING | - | YES |
| **Scientific Provenance Graph** | `/?view=provenance` | DAG Node List & Search | Click node to inspect upstream predecessors & downstream successors | Bidirectional lineage explorer updates smoothly | WORKING | P2 | YES (Added deep link `?node=`) |
| **Collision Event Display: r-φ** | `/?view=event-display` | Canvas & Mode Toggle | Renders 4 reconstructed lepton tracks in CMS barrel | Draws curved tracks with magnetic field curvature & hit markers | WORKING | - | YES |
| **Collision Event Display: η-φ** | `/?view=event-display` | Longitudinal Button | Renders $\eta$ vs $\phi$ planar hit grid | Plots particle coordinates accurately on grid | WORKING | - | YES |
| **Event Display: Channel Filter** | `/?view=event-display` | Channel Dropdown | Filters events to $4\mu, 2e2\mu, 4e$ | Instantly filters dataset and recalculates index | WORKING | P2 | YES |
| **Event Display: Auto-Play** | `/?view=event-display` | Play / Pause Button | Automatically cycles through candidate events | 2-second interval timer cycles events smoothly | WORKING | P3 | YES |
| **Cut Flow & Purity Visualizer** | `/?view=cutflow` | Selection Stage Cards | Displays $\epsilon_S, R_B, S/B$ across selection cuts | Displays progress bars and metric cards | WORKING | - | YES |
| **Dataset Schema Explorer** | `/?view=schema` | Field Table & Search | Displays $D=18$ features, types, stats, and role filters | Real-time filtering, column sorting, role filters | WORKING | P2 | YES (Added sorting & CSV export) |
| **Data Quality Center** | `/?view=schema` | Quality Metric Cards | Audits 0 NaNs, 0 duplicate events, closure ratio | Real audited metrics from 55,000 events | WORKING | - | YES |
| **Model Comparison Lab** | `/?view=model-lab` | Model Benchmark Cards | Compares ROC AUC, latency, params, and sensitivity | Card selection updates head-to-head comparison panel | WORKING | P2 | YES (Added Head-to-Head Delta panel) |
| **Master Ablation Progression** | `/?view=model-lab` | Ablation Study Table | Lists $A_0 \to A_6$ stages and relative sensitivity gains | Sortable table with robust/closure badges | WORKING | P3 | YES (Added column sorting) |
| **Anomaly & OOD Hunting** | `/?view=anomaly` | Discovery Mode Cards | Displays Mahalanobis OOD, Autoencoder, and CWoLa | Displays AUROCs, KS metrics, and Complementarity matrix | WORKING | - | YES |
| **Profile Likelihood Scan** | `/?view=likelihood` | Parameter Slider | Real-time calculation of $-2\Delta\ln\mathcal{L}(\mu)$ and CL boundaries | Interactive slider updates $-2\Delta\ln\mathcal{L}$ in real time | WORKING | - | YES |
| **Multi-Parameter Profile Scans** | `/?view=likelihood` | Parameter Tab Buttons | Switch between $\mu$, $\beta_{ZZ}$, and $\beta_{\text{Red}}$ scans | Switches ranges, nominals, and 1σ/2σ intervals | WORKING | P1 | YES |
| **Covariance & Correlation Viewer**| `/?view=covariance` | Interactive Heatmap | Hover to inspect coupling $\rho_{ij}$ and $V_{ij}$ | Hover updates inspector card with physical interpretation | WORKING | P2 | YES (Added Covariance toggle & CSV) |
| **HEPData Structured Tables** | `/?view=hepdata` | Table & Export Dropdown | Export table in JSON, CSV, or YAML formats | Generates valid formatted downloads on click | WORKING | P2 | YES (Added search & column sort) |
| **Decision & Assumption Registry**| `/?view=decisions` | Tabs & Search Input | Search through 6 decisions and 5 validated assumptions | Filters by keyword and status, exports JSON | WORKING | P2 | YES (Added status filter & JSON export) |
| **Pipeline Reproduction Center** | `/?view=reproduction` | Test & Download Buttons | Triggers pipeline smoke test and generates JSON package | Real-time progress bar and verified JSON download | WORKING | P2 | YES (Added log filtering & progress bar) |
| **Publication Paper Reader** | `/?view=paper` | Section TOC & Search | In-browser 20-section reader and Markdown download | Search filters sections; download saves `.md` | WORKING | P2 | YES (Added search & download) |
| **Research Slide Deck** | `/?view=slides` | Slide Canvas & Arrows | 18 presentation slides with keyboard navigation | ArrowLeft/ArrowRight keys & dropdown switch slides | WORKING | P2 | YES (Added keyboard listeners) |
| **Command Palette (Ctrl+K)** | Global | Modal & Search Input | Search all workspaces and phases, navigate with arrows | Arrow keys + Enter executes commands smoothly | WORKING | P1 | YES (Added Arrow nav & phase shortcuts) |
| **Keyboard Shortcuts Help (?)** | Global | Shortcuts Modal | Opens shortcut cheat sheet on `?` key | ESC / Outside click closes modal | WORKING | P3 | YES |
| **Dark / Light Theme Toggle** | Header | Theme Button | Switches color scheme without contrast degradation | Inverts CSS theme variables cleanly with $>4.5:1$ contrast | WORKING | - | YES |
