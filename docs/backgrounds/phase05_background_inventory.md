# HEPForge Phase 5 — Background Process Inventory & Normalization Metadata

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-BKG-05-INV`  
**Status:** Completed / Empirically Validated  
**Scope:** Inventory of Irreducible and Reducible Backgrounds, Cross Sections, and Normalization Scale Factors  

---

## 1. Background Process Taxonomy

The physical backgrounds contributing to the four-lepton final state ($pp \to 4\ell + X$) are classified into two fundamental physics categories:

```
+---------------------------------------------------------------------------------------------------+
| IRREDUCIBLE BACKGROUNDS (Prompt, genuine electroweak 4-lepton production)                         |
| - Quark-antiquark annihilation: q qbar -> ZZ -> 4l                                                |
| - Gluon-gluon fusion loop box:  gg -> ZZ -> 4l                                                    |
+---------------------------------------------------------------------------------------------------+
                                                  |
+---------------------------------------------------------------------------------------------------+
| REDUCIBLE BACKGROUNDS (Heavy-flavour decays and hadronic jet misidentification / fakes)           |
| - Drell-Yan / Z + jets:  Z/gamma* + jets -> 2l (prompt) + 2l (jet/fake)                           |
| - Top-pair production:   t tbar -> 2l 2nu 2b -> 2l (prompt) + 2l (b-hadron decay)                 |
| - Radiative Diboson:     Z gamma* -> 2l + e+e- (asymmetric internal conversions)                  |
| - WZ production:         WZ -> 3l nu + 1l (jet fake)                                              |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Comprehensive Background Dataset Inventory

| Background Process | Physical Role & Signature | CMS Open Data File | Dataset Identifier | Collision Energy | Cross Section ($\text{pb}$) | $k$-Factor / Scale Factor | Generated Events | Target $\mathcal{L}_{\text{eff}}$ ($\text{fb}^{-1}$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$ZZ \to 4\mu$** | Irreducible diboson continuum ($4\mu$) | `ZZ4mu12.root`, `ZZ4mu11.root` | `ZZTo4mu_8TeV-powheg-pythia6` | $8\text{ TeV} / 7\text{ TeV}$ | $0.077 / 0.067$ | $1.386$ ($gg \to ZZ$ NLO) | $1.499\text{M} / 1.447\text{M}$ | $14,050 / 15,580$ |
| **$ZZ \to 4e$** | Irreducible diboson continuum ($4e$) | `ZZ4e12.root`, `ZZ4e11.root` | `ZZTo4e_8TeV-powheg-pythia6` | $8\text{ TeV} / 7\text{ TeV}$ | $0.077 / 0.067$ | $1.386$ ($gg \to ZZ$ NLO) | $1.499\text{M} / 1.493\text{M}$ | $14,050 / 16,080$ |
| **$ZZ \to 2e2\mu$** | Irreducible diboson continuum ($2e2\mu$) | `ZZ2mu2e12.root`, `ZZ2mu2e11.root` | `ZZTo2e2mu_8TeV-powheg-pythia6`| $8\text{ TeV} / 7\text{ TeV}$ | $0.180 / 0.150$ | $1.386$ ($gg \to ZZ$ NLO) | $1.497\text{M} / 1.479\text{M}$ | $6,000 / 7,120$ |
| **$Z + \text{jets}$ ($m_{\ell\ell} > 50$)** | Reducible Drell-Yan ($Z \to \ell\ell$ + 2 fakes)| `DY50TuneZ12.root`, `DY50TuneZ11.root`| `DYJetsToLL_M-50_TuneZ2Star` | $8\text{ TeV} / 7\text{ TeV}$ | $2955.0 / 2475.0$ | $1.12$ (FEWZ NNLO) | $29.42\text{M} / 36.40\text{M}$ | $8.89 / 13.13$ |
| **$Z + \text{jets}$ ($10 < m_{\ell\ell} < 50$)**| Reducible low-mass Drell-Yan | `DY1012.root`, `DY1011.root` | `DYJetsToLL_M-10To50_TuneZ2Star`| $8\text{ TeV} / 7\text{ TeV}$ | $10.742 / 9507.0$ | $1.12$ (FEWZ NNLO) | $6.46\text{M} / 39.90\text{M}$ | $537.0 / 3.75$ |
| **$t\bar{t} \to 2\ell 2\nu 2b$** | Reducible top-pair (2 prompt $\ell$ + 2 $b$-$\ell$) | `TTBar12.root`, `TTBar11.root` | `TT_CT10_TuneZ2star_8TeV-powheg`| $8\text{ TeV} / 7\text{ TeV}$ | $200.0 / 177.31$ | $0.11$ (7 TeV filter scale) | $6.42\text{M} / 9.77\text{M}$ | $32.1 / 501.0$ |
| **$t\bar{t} + \text{jets}$** | Inclusive multi-jet top pairs | `TTJets12.root`, `TTJets11.root` | `TTJets_TuneZ2star_8TeV-madgraph` | $8\text{ TeV} / 7\text{ TeV}$ | $225.2 / 165.0$ | $1.00$ | $6.89\text{M} / 9.50\text{M}$ | $30.0 / 45.0$ |

---

## 3. Normalization Formula & Event Weighting

For each simulated background process $k$, the expected physical event yield $N_k$ normalized to integrated luminosity $\mathcal{L}_{\text{int}}$ ($11.58\text{ fb}^{-1}$ for 2012, $2.33\text{ fb}^{-1}$ for 2011) is calculated using the standard HEP normalization formula:

$$w_k = \frac{\mathcal{L}_{\text{int}} \cdot \sigma_k \cdot (\text{Scale Factor}_k)}{N_{\text{generated}, k}}$$

$$N_k = w_k \sum_{i=1}^{N_{\text{passing}}} 1$$

Where:
* $\sigma_k$: Theoretical cross section in pb.
* $\text{Scale Factor}_k$: Higher-order QCD/EW $k$-factors ($k_{\text{ZZ}} = 1.386$, $k_{\text{DY}} = 1.12$).
* $N_{\text{generated}, k}$: Exact total number of unweighted events generated in the parent MC sample prior to any analyzer filtering.
