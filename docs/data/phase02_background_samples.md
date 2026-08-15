# HEPForge Phase 2 — Background Monte Carlo Dataset Investigation

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-BKG`  
**Status:** Completed / Baseline Defined  
**Scope:** Standard Model Irreducible & Reducible Backgrounds to $H \to ZZ^* \to 4\ell$  

---

## 1. Physics Classification of Background Processes

The backgrounds to the $H \to ZZ^{(*)} \to 4\ell$ search are physically divided into two major categories based on the source of the four leptons:

```
                                  +---------------------------------------+
                                  |    Total Background in 4l Channel     |
                                  +---------------------------------------+
                                                      |
                         +----------------------------+----------------------------+
                         |                                                         |
                         v                                                         v
          +-----------------------------+                           +-----------------------------+
          |    IRREDUCIBLE BACKGROUND   |                           |    REDUCIBLE BACKGROUND     |
          +-----------------------------+                           +-----------------------------+
          | - qq -> ZZ* -> 4l           |                           | - Z + jets (Drell-Yan + HF) |
          | - gg -> ZZ* -> 4l           |                           | - ttbar -> 2l 2nu 2b        |
          | - 4 prompt, isolated leptons|                           | - WZ + jets -> 3l nu + fake |
          | - Same final state as Higgs |                           | - Non-prompt / fake leptons |
          +-----------------------------+                           +-----------------------------+
```

---

## 2. Background Inventory & Dataset Specifications

### 2.1 Irreducible Non-Resonant Diboson Background ($ZZ \to 4\ell$)
* **Physics Mechanism:** Electroweak production of two on-shell or off-shell neutral gauge bosons decaying to four prompt, isolated leptons.
  * $q\bar{q} \to ZZ$ (dominant tree-level, $t$-channel and $u$-channel quark exchange).
  * $gg \to ZZ$ (subdominant loop-induced box diagram, contributing $\approx 5\text{--}10\%$ of total $ZZ$ rate).
* **Kinematic Signature:** Smooth continuum in $m_{4\ell}$ with a sharp threshold onset at $m_{4\ell} \approx 2 m_Z \approx 182\text{ GeV}$. In the Higgs signal region ($118 < m_{4\ell} < 130\text{ GeV}$), one $Z$ is off-shell.
* **Available CMS Datasets:**
  * `/ZZTo4mu_8TeV-powheg-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` (Record 7820)
  * `/ZZTo4e_8TeV-powheg-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` (Record 7821)
  * `/ZZTo2e2mu_8TeV-powheg-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` (Record 7822)
  * **Derived Benchmark Files (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`):** `ZZTo4mu.root`, `ZZTo4e.root`, `ZZTo2e2mu.root`.
* **Generator:** `POWHEG-BOX` (NLO QCD) + `PYTHIA 6.426` (`TuneZ2star`).
* **Cross Section:** $\sigma(pp \to ZZ \to 4\ell) \approx 0.18\text{ pb}$ (at $\sqrt{s} = 8\text{ TeV}$, for $m_{4\ell} > 100\text{ GeV}$).
* **Sufficiency for HEPForge:** **Fully Sufficient.** High-statistics simulated sample ($>1.5\text{M}$ events) providing smooth modeling across both the signal window ($118\text{--}130\text{ GeV}$) and sidebands ($70\text{--}118\text{ GeV}$ and $130\text{--}180\text{ GeV}$).

### 2.2 Reducible Drell-Yan / $Z+\text{jets}$ Background
* **Physics Mechanism:** $q\bar{q} \to Z/\gamma^* \to \ell^+\ell^-$ produced in association with QCD jets ($Z+b\bar{b}, Z+c\bar{c}$, or light quark/gluon jets). Two prompt leptons form $Z_1$, while secondary leptons from heavy-flavour semi-leptonic decays or misidentified hadron tracks fake the off-shell $Z_2$.
* **Kinematic Signature:** Invariant mass $m_{Z_1}$ peaks sharply at $m_Z = 91.2\text{ GeV}$, while fake leptons have low $p_T$, large impact parameter significance ($\text{SIP}_{3D}$), and non-zero isolation energy ($I_{\text{rel}}$).
* **Available CMS Datasets:**
  * `/DYJetsToLL_M-50_TuneZ2Star_8TeV-madgraph-tarball/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` (Record 7850)
  * **Derived Benchmark File (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`):** `DYJetsToLL.root` / `DYJetsToLL_M-50.root`.
* **Generator:** `MadGraph 5.1` (matrix elements with up to 4 partons) + `PYTHIA 6.426` (MLM matching scheme).
* **Cross Section:** $\sigma(pp \to Z \to \ell\ell, m_{\ell\ell} > 50\text{ GeV}) \approx 3503\text{ pb}$.
* **Sufficiency for HEPForge:** **Sufficient with Methodological Caveat.** While the MC sample contains $>30\text{M}$ events, the four-lepton fake rate is very small ($\sim 10^{-4}$ per fake lepton), resulting in limited MC events surviving tight isolation cuts. In published CMS analyses, $Z+\text{jets}$ is estimated using data-driven control regions (same-sign or relaxed isolation). HEPForge will use the MC sample to benchmark isolation variables and train ML classifiers, while validating sideband normalization.

### 2.3 Reducible Top-Pair Production ($t\bar{t}$)
* **Physics Mechanism:** $pp \to t\bar{t} \to (W^+ b)(W^- \bar{b}) \to (\ell^+ \nu b)(\ell^- \bar{\nu} \bar{b})$. Two prompt isolated leptons from $W$ decays plus two non-prompt leptons from $b$-hadron semi-leptonic decays ($b \to c \ell \nu$).
* **Kinematic Signature:** Large missing transverse energy ($E_T^{\text{miss}}$), high $b$-jet multiplicity, broad non-resonant dilepton invariant mass distribution (no peak at $m_Z$).
* **Available CMS Datasets:**
  * `/TTJets_FullLeptMGDecays_8TeV-madgraph-tauola/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` (Record 7880)
  * **Derived Benchmark File (DOI: `10.7483/OPENDATA.CMS.JKB8.D634`):** `TTJets.root`.
* **Generator:** `MadGraph 5.1` + `TAUOLA` + `PYTHIA 6.426`.
* **Cross Section:** $\sigma(pp \to t\bar{t} \to 2\ell 2\nu 2b) \approx 25.8\text{ pb}$.
* **Sufficiency for HEPForge:** **Fully Sufficient.** Effectively eliminated by the $m_{Z_1}$ window ($40\text{--}120\text{ GeV}$) and $\text{SIP}_{3D} < 4.0$ cuts; provides vital non-prompt lepton distributions for ML training.

### 2.4 Auxiliary Reducible Backgrounds ($WZ + \text{jets}$ and $Z\gamma$)
* **$WZ \to 3\ell\nu$:** Three prompt leptons plus one fake jet. (Cross section $\approx 12.6\text{ pb}$; available in derived collection as `WZJets.root`).
* **$Z\gamma \to \ell^+\ell^-\gamma$ with $\gamma \to e^+e^-$ asymmetric conversion:** Asymmetric photon conversions in the tracker produce an electron pair with small opening angle ($\Delta R < 0.1$) and small invariant mass ($m_{ee} < 4\text{ GeV}$).
* **Sufficiency:** Included in the derived dataset collection; vetoed by the same-sign / same-flavour pairing constraints and minimum invariant mass cuts ($m_{\ell\ell} > 4\text{ GeV}$).

---

## 3. Background Normalization & Cross Section Summary

| Process | Process Type | Generator | $\sigma_{\text{prod}} \times \mathcal{B}$ | Target Int. Lumi ($\mathcal{L}_{\text{target}}$) | Expected Yield (Pre-Selection) | Expected Yield (Post-Baseline Selection) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$q\bar{q} \to ZZ \to 4\ell$** | Irreducible | `POWHEG` | $0.18\text{ pb}$ | $11.6\text{ fb}^{-1}$ | $\approx 200\text{--}300$ | $\approx 8.5 \pm 0.8$ (in $118\text{--}130\text{ GeV}$) |
| **$gg \to ZZ \to 4\ell$** | Irreducible | `POWHEG` / $k$-factor | Included via $k \approx 1.25$ | $11.6\text{ fb}^{-1}$ | $\approx 20\text{--}30$ | $\approx 0.8 \pm 0.1$ |
| **$Z + \text{jets} / DY$** | Reducible | `MadGraph` | $3503\text{ pb}$ | $11.6\text{ fb}^{-1}$ | $\approx 10,000$ (Loose $4\ell$) | $\approx 1.2 \pm 0.4$ |
| **$t\bar{t} \to 2\ell 2\nu 2b$** | Reducible | `MadGraph` | $25.8\text{ pb}$ | $11.6\text{ fb}^{-1}$ | $\approx 500$ | $\approx 0.3 \pm 0.1$ |
| **$WZ \to 3\ell\nu$** | Reducible | `MadGraph` | $12.6\text{ pb}$ | $11.6\text{ fb}^{-1}$ | $\approx 300$ | $\approx 0.1 \pm 0.05$ |
| **Total SM Background** | **All Sources** | — | — | **$11.6\text{ fb}^{-1}$** | — | **$\approx 10.9 \pm 1.0$ events** |

*(Note: Yields represent realistic benchmark expectations aligned with CMS 8 TeV discovery papers for the certified $11.6\text{ fb}^{-1}$ Run B+C period. Exact numerical counts will be evaluated in Phase 6).*

---

## 4. Background Modeling Limitations & Mitigation

1. **Finite MC Statistics in Reducible Tails:**
   * *Limitation:* The extreme rejection factor ($>10^5$) against $Z+\text{jets}$ means that only a handful of simulated $Z+\text{jets}$ events survive full cut-based selection, leading to non-negligible Poisson uncertainty on MC background estimates.
   * *Mitigation:* In Phase 6 and Phase 8, HEPForge will implement smooth parametric probability density functions (PDFs) (e.g., Landau / Polynomial / Bernstein polynomials) fitted to sideband regions ($m_{4\ell} \in [70, 115] \cup [130, 180]\text{ GeV}$) to constrain background normalizations robustly.
2. **$gg \to ZZ$ Box Diagram Correction:**
   * *Limitation:* Tree-level NLO generators (`POWHEG`) do not fully include the $gg \to ZZ$ loop box diagram.
   * *Mitigation:* Apply standard CMS theoretical scaling factor ($k_{\text{factor}} \approx 1.25\text{--}1.30$) to the $ZZ$ continuum template.
