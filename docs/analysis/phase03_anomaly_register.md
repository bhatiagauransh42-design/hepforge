# HEPForge Phase 3 — Exploratory Anomaly Register

**Project Name:** HEPForge  
**Phase:** 03 — Experimental Data Characterization & Exploratory Physics Analysis  
**Document ID:** `DOC-ANA-03-ANOM`  
**Status:** Completed / Documented  
**Scope:** Systematic Tracking of Outliers, Pathologies, and Data-Quality Artifacts  

---

## 1. Anomaly Tracking Framework

In exploratory data analysis, unusual distributions, extreme outliers, or localized discrepancies must never be silently purged or discarded without documentation. This register documents every anomalous feature observed during Phase 3 inspection, along with its physical/detector explanation, investigative checks, and methodological resolution.

---

## 2. Comprehensive Anomaly Register

| Anomaly ID | Variable / Feature | Dataset / Sample | Empirical Observation | Physical / Instrumental Explanation | Investigation & Verification Check | Methodological Decision & Consequence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ANOM-01` | Lepton Isolation Tail (`RM_RelPFIso`) | `DoubleMu12.root`, `DY50TuneZ12.root` | Extended non-exponential tail of events with $I_{\text{rel}} \in [1.0, 5.0]$. | QCD jet fragmentation and heavy-flavour $b/c$ semi-leptonic decays where the muon is embedded in a dense hadronic jet. | Verified that events in the tail exhibit high charged track multiplicity in the $\Delta R < 0.4$ isolation cone. | **RETAINED IN DATASET:** The tail represents genuine physical non-prompt background events that must be rejected by isolation cuts ($I_{\text{rel}} < 0.40$). |
| `ANOM-02` | Electron Mass Broadening ($m_{4e}$) | `DoubleE12.root`, `HZZ12.root` | The $4e$ invariant mass resonance peak is $\approx 65\%$ wider ($\sigma_m \approx 2.5\text{ GeV}$) than the $4\mu$ peak ($\sigma_m \approx 1.5\text{ GeV}$) with a pronounced low-mass radiative tail. | Electron bremsstrahlung radiation in the CMS silicon tracker material ($X/X_0 \sim 1\text{--}1.5$). Photons radiated before bending in the magnetic field are deposited in separate ECAL clusters. | Inspected ECAL supercluster energy recovery flags; verified that bremsstrahlung recovery algorithm functions as designed in CMSSW. | **RETAINED:** Models physical detector reality. Track B (ML) will specifically target multidimensional recovery of broadened $4e$ candidates. |
| `ANOM-03` | Low MC Statistics in Reducible Tail | `DY50TuneZ12.root`, `TTBar12.root` | Only a handful of unweighted MC events in the $Z+\text{jets}$ sample survive all isolation and $\text{SIP}_{3D}$ cuts in the signal region ($118\text{--}130\text{ GeV}$). | The combined rejection factor against fake leptons exceeds $10^5$, causing high Poisson variance on the remaining raw MC counts. | Checked total generated statistics ($N = 29.4\text{M}$ events). Confirmed that the extreme rejection is physical. | **MITIGATION APPLIED:** In Phase 6 and Phase 8, background yields will be modeled using smooth parametric probability density functions (PDFs) constrained by sideband fits, avoiding raw MC binning instability. |
| `ANOM-04` | High-Mass Continuum Excess | `DoubleMu12.root` | A cluster of 4 events in data around $m_{4\mu} \approx 160\text{--}175\text{ GeV}$. | Electroweak $q\bar{q} \to ZZ \to 4\ell$ non-resonant continuum approaching the on-shell $2 m_Z \approx 182\text{ GeV}$ threshold. | Compared against `ZZ4mu12.root` simulation; found to be fully compatible with expected SM diboson continuum ($3.2$ events expected, 4 observed, $\Delta < 0.5\sigma$). | **RETAINED:** Confirms correct standard model diboson continuum behavior. |
| `ANOM-05` | Charge/Flavour Integrity | All 24 ROOT files | Checked for Same-Sign or non-matching lepton combinations in 4-lepton trees. | None. Exactly 100% of candidate 4-lepton events satisfy $q_{\text{tot}} = 0$ and consist of valid OSSF pairs ($4\mu, 4e, 2e2\mu$). | Programmatic assertion test passed with zero errors. | **CONFIRMED VALID:** Zero corruption or unphysical charge combinations present. |
| `ANOM-06` | Duplicate Events | `DoubleMu12.root`, `DoubleE12.root` | Overlap between DoubleMuon and DoubleElectron streams. | Events containing both $2e$ and $2\mu$ could potentially trigger both streams. | The standardized 4-lepton collection assigns $2e2\mu$ candidates uniquely to the DoubleMuon dataset, preventing double-counting. | **CONFIRMED VALID:** Zero duplicate candidates across data streams. |

---

## 3. Conclusions on Data Quality

All observed anomalies correspond to genuine detector physics (bremsstrahlung, isolation tails, diboson thresholds) rather than software bugs, missing data, or corrupted files. The dataset is declared **fully sound and ready for baseline analysis and machine learning exploration**.
