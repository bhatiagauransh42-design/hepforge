# HEPForge Phase 16 — Mass-Blind Anomaly Search Protocols

**Project Name:** HEPForge  
**Phase:** 16 — Uncertainty-Aware ML, Out-of-Distribution Physics, Anomaly Detection & Weakly Supervised Discovery  
**Document ID:** `DOC-ANO-16-MASSBLIND`  
**Status:** Completed & Empirically Verified  
**Scope:** Training Anomaly Models on Mass-Blinded Features ($D=18$)  

---

## 1. Feature Protocol

The autoencoder is trained strictly on the $18$ mass-blinded kinematic, vertex, and angular features, explicitly omitting $m_{4\ell}, m_{Z_1}, m_{Z_2}, m_{ij}$.

---

## 2. Advantages of Mass-Blind Anomaly Detection

1. **True Resonant Agnosticism:** Detects narrow and broad resonances at arbitrary invariant mass poles ($m_X \in [70, 800]\text{ GeV}$).
2. **Smooth Background Transfer:** Allows background estimation via smooth sideband interpolation.
