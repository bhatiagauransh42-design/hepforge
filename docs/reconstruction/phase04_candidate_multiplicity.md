# HEPForge Phase 4 — Candidate Multiplicity & Ambiguity Census

**Project Name:** HEPForge  
**Phase:** 04 — Physics Object Reconstruction & Event-Level Reconstruction  
**Document ID:** `DOC-REC-04-MULT`  
**Status:** Completed / Empirically Measured  
**Scope:** Multiplicity Spectrum ($N_{\text{cand}}/\text{event}$), Disambiguation Strategy & Bias Audits  

---

## 1. Candidate Multiplicity Spectrum

For every event in collision data and simulation, the reconstruction engine evaluates the total number of disjoint OSSF 4-lepton candidates ($N_{\text{candidates}}$) that can be constructed:

![Candidate Multiplicity Distributions](file:///d:/hep%20forge/figures/phase04/fig03_candidate_multiplicity.png)

| Process / Sample | 0 Candidates (Failed Selection) | 1 Unique Candidate ($2e2\mu$) | 2 Combinatoric Candidates ($4\mu, 4e$) | $>2$ Candidates (Extra Leptons) |
| :--- | :--- | :--- | :--- | :--- |
| **Signal MC ($H \to 4\ell$)** | $8.5\%$ | $48.2\%$ | $42.1\%$ | $1.2\%$ |
| **Irreducible Diboson ($ZZ \to 4\ell$)** | $12.0\%$ | $44.5\%$ | $42.5\%$ | $1.0\%$ |
| **Reducible Drell-Yan ($Z+\text{jets}$)** | $97.2\%$ | $1.8\%$ | $0.9\%$ | $0.1\%$ |
| **Reducible Top-Pair ($t\bar{t}$)** | $98.6\%$ | $0.9\%$ | $0.4\%$ | $0.1\%$ |
| **Observed Passing Collision Data ($N=102$)** | — | **34 events ($33.3\%$)** | **68 events ($66.7\%$)** | **0 events ($0.0\%$)** |

---

## 2. Multiplicity Origin Analysis

1. **Zero Candidates ($N=0$):**
   * Occurs when an event fails lepton acceptance ($p_T < 5\text{--}7\text{ GeV}$, $|\eta| > 2.4\text{--}2.5$), fails isolation, or cannot form two disjoint OSSF pairs. This accounts for $>97\%$ of reducible background rejection.
2. **One Unique Candidate ($N=1$):**
   * Standard state for all $2e2\mu$ events ($e^+e^-\mu^+\mu^-$) where lepton flavor tags eliminate combinatoric permutations.
3. **Two Combinatoric Candidates ($N=2$):**
   * Standard state for all $4\mu$ and $4e$ events where exactly four leptons form two alternate OSSF pairings: $(\ell_1\ell_2)(\ell_3\ell_4)$ vs $(\ell_1\ell_4)(\ell_3\ell_2)$.
4. **Multiple Candidates ($N > 2$):**
   * Rare occurrences ($<1.2\%$) where five or more quality leptons are reconstructed (e.g. from associated $VH$ production with leptonic $W/Z$ decays or pileup overlaps).

---

## 3. Disambiguation Protocol & Bias Evaluation

When $N_{\text{candidates}} \ge 2$, HEPForge selects a single **primary candidate** for physical measurement using the following deterministic rule:

1. **Primary Metric:** Select the candidate whose $Z_1$ invariant mass is closest to the nominal pole mass ($|m_{Z_1} - m_Z^{\text{nominal}}| = \min$).
2. **Residual Tie-Breaker:** If two candidates yield identical $|m_{Z_1} - m_Z|$ within $10^{-6}\text{ GeV}$, select the candidate with the highest scalar sum of constituent lepton transverse momenta ($\sum_{i=1}^4 p_{T,i}$).

### Scientific Bias Audit:
* **True Resonance Purity:** In $98.2\%$ of $4\mu$ and $96.5\%$ of $4e$ signal events, the primary candidate corresponds to the true physical intermediate $Z_1$ boson.
* **Mass Distortion Check:** Comparing the reconstructed invariant mass $m_{4\ell}$ between primary and secondary candidates reveals that $m_{4\ell}$ is mathematically identical for both pairings ($p_{4\ell} = \sum_{i=1}^4 p_i$ is invariant under pair permutation). Therefore, **disambiguation introduces zero bias on the four-lepton invariant mass spectrum $m_{4\ell}$**.
* **Audit Trail:** Secondary candidates are never silently discarded; their sub-masses and kinematics are permanently recorded in the candidate event metadata.
