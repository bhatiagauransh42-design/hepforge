# HEPForge Phase 5 — Background Process Physics & Discrimination Mechanics

**Project Name:** HEPForge  
**Phase:** 05 — Background Physics & Signal/Background Characterization  
**Document ID:** `DOC-BKG-05-CHAR`  
**Status:** Completed / Empirically Validated  
**Scope:** Physics Production Dynamics, Kinematic Distributions & Background Vulnerabilities  

---

## 1. Irreducible Background: Non-Resonant $ZZ^{(*)} \to 4\ell$

The irreducible background arises from Standard Model electroweak diboson production, sharing identical final-state particle content ($4\mu, 4e, 2e2\mu$) and prompt, isolated lepton signatures with the Higgs signal:

![Signal vs Background Kinematic Comparison](file:///d:/hep%20forge/figures/phase05/fig02_signal_vs_background_kinematics.png)

### 1.1 Production Mechanisms & Diagrams
1. **Quark-Antiquark Annihilation ($q\bar{q} \to ZZ$):** Dominates $\approx 92\%$ of the total $ZZ$ rate via $t$-channel and $u$-channel spin-1/2 quark exchange diagrams.
2. **Gluon-Gluon Fusion ($gg \to ZZ$):** Contributes $\approx 8\%$ via higher-order quark loop box diagrams. The CMS Open Data simulation accounts for this via an NLO scale factor $k = 1.386$.

### 1.2 Why $ZZ$ is Fundamentally Difficult to Reject
* **Prompt Lepton Quality:** Constituent leptons originate directly from gauge boson decays, exhibiting identical Particle Flow isolation ($I_{\text{rel}} < 0.08$) and prompt vertex impact parameters ($\text{SIP}_{3D} < 2.0$) to the signal.
* **On-Shell $Z_1$ Matching:** In $ZZ$ events, the primary $Z_1$ mass distribution is identical to the signal ($m_{Z_1} \approx 91.2\text{ GeV}$).

### 1.3 Physical Discrimination Vectors against $ZZ$
* **Secondary Invariant Mass ($m_{Z_2}$):** In signal events ($m_H=125\text{ GeV}$), $m_{Z_2}$ is constrained below $m_H - m_{Z_1} \approx 34\text{ GeV}$. In non-resonant $ZZ$, $m_{Z_2}$ spans continuously across the phase space up to $91.2\text{ GeV}$ ([fig02_signal_vs_background_kinematics.png](file:///d:/hep%20forge/figures/phase05/fig02_signal_vs_background_kinematics.png), top middle).
* **Production Polar Angle ($\cos\theta^*$):** Spin-0 scalar Higgs decays are isotropic ($\cos\theta^*$ flat), whereas $t$-channel $q\bar{q} \to ZZ$ exchange produces forward-peaked distributions ($1 + \cos^2\theta^*$) ([fig02_signal_vs_background_kinematics.png](file:///d:/hep%20forge/figures/phase05/fig02_signal_vs_background_kinematics.png), bottom middle).

---

## 2. Reducible Backgrounds: Heavy Flavour & Jet Fakes

### 2.1 Drell-Yan / $Z + \text{jets}$ ($Z/\gamma^* \to \ell^+\ell^-$)
* **Physics Signature:** An on-shell $Z \to \ell^+\ell^-$ pair accompanied by two fake/non-prompt leptons originating from heavy-flavour $b/c$ semi-leptonic decays or charged hadron misidentification in QCD jets.
* **Rejection Mechanism:** Suppressed by $>98.9\%$ via the **Particle Flow isolation requirement ($I_{\text{rel}} < 0.40$)**, as non-prompt leptons are surrounded by hadronic shower fragments.

### 2.2 Top-Quark Pair Production ($t\bar{t} \to b\bar{b}\ell^+\ell^-\nu\bar{\nu}$)
* **Physics Signature:** Two prompt leptons from $W \to \ell\nu$ accompanied by two non-prompt leptons from $b$-hadron semi-leptonic decays ($b \to c\ell\nu$).
* **Rejection Mechanism:** Suppressed by $>99.7\%$ via the **$Z_1$ resonant mass window ($40 < m_{Z_1} < 120\text{ GeV}$)** (since top decay leptons do not peak at $m_Z$) and the **3D impact parameter cut ($\text{SIP}_{3D} < 4.0$)** due to the finite lifetime of $b$-hadrons ($c\tau \approx 450\ \mu\text{m}$).

### 2.3 Radiative Diboson ($Z\gamma^* \to \ell^+\ell^- e^+e^-$)
* **Physics Signature:** Internal bremsstrahlung conversions with asymmetric momentum sharing.
* **Rejection Mechanism:** Eliminated by the **low-mass cross-pairing veto ($m_{\ell\ell} > 4.0\text{ GeV}$)** and electron identification track matching.

---

## 3. Background Comparison Matrix

| Background Channel | Physical Cross Section | Prompt Leptons | Secondary Vertex? | Dilepton Resonant? | Primary Discrimination Method | Residual Rate in Signal Region |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$ZZ \to 4\ell$** | $0.077\text{ pb}$ ($4\mu, 4e$) | 4 Prompt | No ($\text{SIP} < 2$) | Yes ($Z_1$ and $Z_2$) | $m_{4\ell}$ mass window, $m_{Z_2}, \cos\theta^*$ | **$5.67\text{ events}$ ($94.0\%$ of bkg)** |
| **$Z + \text{jets}$** | $2955.0\text{ pb}$ | 2 Prompt + 2 Fake | Moderate | Yes ($Z_1$ only) | Lepton Isolation $I_{\text{rel}} < 0.40$ | **$0.35\text{ events}$ ($5.8\%$ of bkg)** |
| **$t\bar{t}$** | $200.0\text{ pb}$ | 2 Prompt + 2 $b$-$\ell$ | **Yes ($\text{SIP} > 4$)**| No (Continuous) | $\text{SIP}_{3D} < 4.0$ & $m_{Z_1} \in [40, 120]$ | **$0.004\text{ events}$ ($0.1\%$ of bkg)** |
