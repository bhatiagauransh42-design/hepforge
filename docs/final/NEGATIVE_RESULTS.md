# HEPForge — Comprehensive Negative Results Ledger

**Project Name:** HEPForge  
**Phase:** 17 — Final Scientific Synthesis, End-to-End Validation & Publication  
**Document ID:** `DOC-FINAL-17-NEGRESULTS`  
**Status:** Completed & Empirically Audited  
**Scope:** Honest Scientific Documentation of Failed Experiments, Redundant Architectures & Null Hypotheses  

---

## 1. Summary of Negative Results

In strict adherence to scientific rigor, all experiments that produced null, marginal, or unphysical outcomes are recorded:

1. **Unblinded Feature Inclusion ($m_{4\ell}$ in Training Inputs):**
   * *Outcome:* Achieved artificial ROC AUC $>0.998$, but completely failed the sideband Kolmogorov-Smirnov test ($p_{\text{KS}} = 0.000$), fabricating severe false signal peaks. Formally rejected in Phase 8.
2. **Aggressive Adversarial Mass Decorrelation ($\lambda_{\text{mass}} > 5.0$):**
   * *Outcome:* Succeeded in forcing $\text{dCor} \to 0.005$, but severely degraded physics signal efficiency ($\Delta\text{AUC} = -0.0618$), dropping discovery significance below the classical baseline ($2.85\sigma$). Formally rejected in Phase 12.
3. **Graph Neural Networks vs Tabular ResNet:**
   * *Outcome:* Heterogeneous Lepton-Boson GNNs added substantial parameter complexity ($31,265$ weights vs $14,200$) and $4\times$ higher training latency without statistically significant sensitivity gains over optimized tabular ResNet ($\Delta Z = +0.000\sigma$).
4. **Normalizing Flow Likelihood Density for OOD:**
   * *Outcome:* Flow-based log-likelihood density estimates suffered from likelihood-pathology anomalies in high dimensions, erroneously flagging high-density low-energy noise while missing exotic high-mass boosts. Replaced by Latent Mahalanobis OOD in Phase 16.
5. **Aggressive Synthetic Oversampling (SMOTE on $Z+\text{jets}$):**
   * *Outcome:* Corrupted the prompt signal category boundary and inflated fake signal rates by $3.4\times$. Replaced by focal loss regularized training in Phase 14.
