# HEPForge Phase 2 — Signal Monte Carlo Dataset Investigation

**Project Name:** HEPForge  
**Phase:** 02 — CMS Open Data & Experimental Dataset Investigation  
**Document ID:** `DOC-DATA-02-SIG`  
**Status:** Completed / Baseline Defined  
**Scope:** Standard Model Higgs Boson Signal Simulation ($H \to ZZ^* \to 4\ell$)  

---

## 1. Physical Signal Process & Decay Topologies

The signal investigated in HEPForge is the Standard Model (SM) Higgs boson with a nominal mass of $m_H = 125.0\text{ GeV}$ (consistent with the ATLAS/CMS Run 1 combined discovery measurement $m_H \approx 125.09 \pm 0.24\text{ GeV}$).

The decay process proceeds via intermediate neutral electroweak gauge bosons:

$$pp \to H + X \to Z Z^{(*)} + X \to 4\ell + X \quad (\ell \in \{e, \mu\})$$

### 1.1 Final State Topologies & Branching Ratios
At $m_H = 125.0\text{ GeV}$, the total SM Higgs decay width is $\Gamma_H \approx 4.07\text{ MeV}$. The relevant branching fractions according to LHC Higgs Cross Section Working Group (LHC-HXSWG) Yellow Report 4 recommendations are:

$$\mathcal{B}(H \to ZZ^*) \approx 2.62 \times 10^{-2}$$

Accounting for the leptonic branching ratios of the $Z$ boson ($\mathcal{B}(Z \to \ell^+\ell^-) \approx 3.3658\%$ per flavour):

* **$4\mu$ channel ($H \to \mu^+\mu^-\mu^+\mu^-$):**
  $$\mathcal{B}(H \to 4\mu) = \mathcal{B}(H \to ZZ^*) \times [\mathcal{B}(Z \to \mu^+\mu^-)]^2 \approx 2.62 \times 10^{-2} \times (0.03366)^2 \approx 2.97 \times 10^{-5}$$
* **$4e$ channel ($H \to e^+e^-e^+e^-$):**
  $$\mathcal{B}(H \to 4e) = \mathcal{B}(H \to ZZ^*) \times [\mathcal{B}(Z \to e^+e^-)]^2 \approx 2.97 \times 10^{-5}$$
* **$2e2\mu$ channel ($H \to e^+e^-\mu^+\mu^- + \mu^+\mu^-e^+e^-$):**
  $$\mathcal{B}(H \to 2e2\mu) = 2 \times \mathcal{B}(H \to ZZ^*) \times \mathcal{B}(Z \to e^+e^-) \times \mathcal{B}(Z \to \mu^+\mu^-) \approx 5.94 \times 10^{-5}$$
* **Total $H \to 4\ell$ Branching Ratio ($\ell \in \{e, \mu\}$):**
  $$\mathcal{B}(H \to ZZ^* \to 4\ell) \approx 1.25 \times 10^{-4}$$

---

## 2. Production Mechanisms at $\sqrt{s} = 8\text{ TeV}$

At LHC center-of-mass energy $\sqrt{s} = 8\text{ TeV}$, Higgs boson production is composed of five distinct electroweak and QCD processes:

| Production Mechanism | Diagram / Description | Theoretical $\sigma_{\text{SM}}$ (NNLO+NNLL QCD + NLO EW) | Fraction of Total $\sigma$ | Cross Section $\times \mathcal{B}(4\ell)$ |
| :--- | :--- | :--- | :--- | :--- |
| **Gluon-Gluon Fusion ($gg\text{F}$)** | $gg \to H$ via top-quark virtual loop | $19.27\text{ pb}$ | $\approx 87.2\%$ | $2.41\text{ fb} = 0.00241\text{ pb}$ |
| **Vector Boson Fusion ($\text{VBF}$)** | $qq' \to qq' H$ via $t$-channel $W/Z$ exchange | $1.58\text{ pb}$ | $\approx 7.1\%$ | $0.20\text{ fb} = 0.00020\text{ pb}$ |
| **$WH$ Associated Production ($W\text{H}$)** | $q\bar{q}' \to W^* \to W H$ (Higgstrahlung) | $0.70\text{ pb}$ | $\approx 3.2\%$ | $0.09\text{ fb} = 0.00009\text{ pb}$ |
| **$ZH$ Associated Production ($Z\text{H}$)** | $q\bar{q} / gg \to Z^* \to Z H$ | $0.42\text{ pb}$ | $\approx 1.9\%$ | $0.05\text{ fb} = 0.00005\text{ pb}$ |
| **$t\bar{t}H$ Associated Production** | $gg / q\bar{q} \to t\bar{t} H$ | $0.13\text{ pb}$ | $\approx 0.6\%$ | $0.02\text{ fb} = 0.00002\text{ pb}$ |
| **Total Combined Signal** | **All SM Production Modes** | **$22.10\text{ pb}$** | **$100.0\%$** | **$2.76\text{ fb} = 0.00276\text{ pb}$** |

---

## 3. Available CMS Open Data Signal Samples

### 3.1 Primary Signal Benchmark Sample: `SMHiggsToZZTo4L_M-125_8TeV`
* **Dataset Name:** `/SMHiggsToZZTo4L_M-125_8TeV-powheg-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM`
* **CERN Open Data Record:** Record 7753 (and derived trees in DOI `10.7483/OPENDATA.CMS.JKB8.D634`, e.g. `Higgs4L12.root` / `SMHiggsToZZTo4L.root`)
* **Collision Energy:** $\sqrt{s} = 8\text{ TeV}$
* **Generator:** `POWHEG-BOX v1` (NLO QCD matrix elements for $gg\text{F}$) interfaced with `PYTHIA 6.426` for parton showering, hadronization, and underlying event.
* **Underlying Event Tune:** `TuneZ2star` (CMS standard tune for 8 TeV modeling).
* **Detector Simulation:** Full `Geant4` simulation of CMS geometry, tracking detectors, ECAL, HCAL, and muon chambers.
* **Pileup Simulation:** `PU_S10` scenario (Poisson distribution matching the 2012 collision in-time and out-of-time pileup profile, $\langle \mu \rangle \approx 21$).
* **Event Statistics in Public Record:** 299,973 simulated events in full AODSIM, corresponding to an effective integrated luminosity $\mathcal{L}_{\text{eff}} \approx 108,000\text{ fb}^{-1}$ (providing extremely high statistical precision for ML training without MC statistical fluctuations).

### 3.2 Auxiliary Production Mode Samples
1. **Vector Boson Fusion:** `/VBF_HToZZTo4L_M-125_8TeV-powheg-pythia6/Summer12_DR53X-PU_S10_START53_V7A-v1/AODSIM` (Record 7760). Contains forward jet topologies.
2. **Associated $WH$ & $ZH$:** `/WH_HToZZTo4L_M-125_8TeV-pythia6/AODSIM` and `/ZH_HToZZTo4L_M-125_8TeV-pythia6/AODSIM` (Records 7765, 7766).
3. **Associated $t\bar{t}H$:** `/TTbarH_HToZZTo4L_M-125_8TeV-pythia6/AODSIM`.

---

## 4. Signal Sample Strategy for HEPForge

### 4.1 Primary Signal Definition
For the core comparative research question (Track A vs Track B), HEPForge selects the **inclusive SM Higgs dataset (`SMHiggsToZZTo4L_M-125_8TeV` / `Higgs4L12.root`)** as the primary signal benchmark.

### 4.2 Scientific Justification
1. **Dominance of $gg\text{F}$:** Gluon-gluon fusion accounts for $>87\%$ of all signal events in the four-lepton channel.
2. **Standardization across Channels:** The inclusive sample models all three sub-channels ($4\mu, 4e, 2e2\mu$) symmetrically with official CMS detector calibrations.
3. **Cross-Section Weighting:** In the derived ntuple format (DOI `10.7483/OPENDATA.CMS.JKB8.D634`), each simulated event carries an exact normalization weight:
   $$w_i = \frac{\sigma_{\text{SM}} \times \mathcal{B} \times \mathcal{L}_{\text{target}}}{N_{\text{generated}}} \times \epsilon_{\text{filter}}$$
   allowing seamless projection to the target certified CMS luminosity of $11.6\text{ fb}^{-1}$ (2012 Run B+C) or $19.7\text{ fb}^{-1}$ (full 2012).

### 4.3 Signal Exclusions & Boundaries
* **Alternative Mass Hypotheses ($m_H = 120, 130, 140\text{ GeV}$):** Cataloged for future hypothesis testing in Phase 16; excluded from the primary Phase 1–15 baseline to maintain experimental focus on the nominal $125.0\text{ GeV}$ SM Higgs.
* **Exotic / BSM Higgs Models:** Excluded from the scope of this baseline study.
