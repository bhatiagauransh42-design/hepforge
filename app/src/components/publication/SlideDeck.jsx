import React, { useState, useEffect } from 'react';
import { Presentation, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Activity, Maximize2 } from 'lucide-react';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function SlideDeck({ onNavigate }) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const slides = [
    { title: "HEPForge: Physics-Safe Machine Learning in H -> ZZ* -> 4l", subtitle: "Final Scientific Research Presentation · August 2026", bullets: ["Independent research investigation on CMS Open Data (13.91 fb⁻¹)", "Physics-safe machine learning without invariant mass sculpting", "+24.5% discovery sensitivity gain and +21.5% precision improvement over classical cuts", "Fully reproducible end-to-end framework"] },
    { title: "1. The Core Scientific Question", subtitle: "Motivation & Objectives", bullets: ["Can machine learning extract genuine additional physics sensitivity from public LHC collision data?", "How can we guarantee zero mass sculpting on continuous background?", "Do ML improvements survive full experimental systematic variations?"] },
    { title: "2. Physics Motivation & Golden Channel", subtitle: "Scalar Boson Coupling", bullets: ["H -> ZZ* -> 4l provides complete four-momentum reconstruction", "Distinctive 5D angular decay correlations (cos theta*, phi, cos theta_1, cos theta_2, phi_1)", "Scalar Higgs decays differ from vector qqbar -> ZZ continuum dibosons"] },
    { title: "3. Dataset & Quality Control", subtitle: "CERN CMS Open Data Record 5501", bullets: ["13.91 fb⁻¹ total integrated luminosity (2.33 fb⁻¹ at 7 TeV, 11.58 fb⁻¹ at 8 TeV)", "55,000 cleanly partitioned events (38,403 train, 8,291 val, 8,306 test)", "Strict signal region blinding ([118, 130] GeV) maintained across exploratory phases"] },
    { title: "4. Classical Cut-Based Baseline (A0)", subtitle: "Transparent Physics Reference", bullets: ["Rectangular cuts on pT, isolation (I_rel < 0.40), vertex displacement (SIP_3D < 4.0)", "Expected Discovery Significance: Z = 3.031 sigma +- 0.065 sigma", "Signal-strength precision: sigma_mu = +-0.330, Signal-to-Background S/B = 1.469"] },
    { title: "5. Mass-Blinded ML Feature Space", subtitle: "Configuration C (D=18)", bullets: ["Strictly isolates kinematics, isolation, and 5D angular tensors", "Explicitly excludes m4l, mZ1, mZ2, mij to prevent delta-peak mass sculpting", "Validated via sideband Kolmogorov-Smirnov test: p_KS = 0.890 (Zero Sculpting)"] },
    { title: "6. Systematic Robustness & Adversarial ML", subtitle: "Phase 12 Qualification", bullets: ["Evaluated under severe shifts in energy scale (+-1.5%), isolation (+5%), and vertex smearing (+0.5 sigma)", "Adversarial debiasing guarantees Z_worst >= 3.71 sigma across all perturbations", "Distance correlation bounded at dCor(s, m4l) = 0.021"] },
    { title: "7. Multiclass Background Decomposition", subtitle: "Phase 14 In-Situ Profiling", bullets: ["4-class physical taxonomy: H -> 4l, qqbar -> ZZ, Z+jets, ttbar", "Enables in-situ background normalization constraints in dedicated control regions", "Tightens sigma(beta_ZZ) from +-10% to +-5.5% (45% error reduction) and sigma(beta_Red) from +-30% to +-12%"] },
    { title: "8. Simulation-to-Data Domain Adaptation", subtitle: "Phase 15 Transfer Validation", bullets: ["Domain classifier D(X) unadapted AUC = 0.6426, driven by pileup tracking tails", "Domain Adversarial Training (DANN, lambda=0.50) reduces domain distinguishability to AUC = 0.5110", "Establishes post-adaptation selection closure R(0.70) = 1.002 +- 0.048 in collision sidebands"] },
    { title: "9. Uncertainty Quantification & OOD Detection", subtitle: "Phase 16 Reliability", bullets: ["10-Model Deep Ensemble achieves ECE = 0.009 (0.9%) calibration and Brier = 0.0465", "Epistemic uncertainty strongly correlates with classification error (r = +0.596)", "Selective prediction (15% abstention) reduces error by 37.0% while preserving 99.5% of discovery sensitivity"] },
    { title: "10. Unsupervised Anomaly Detection & Weak Supervision", subtitle: "Phase 16 Discovery", bullets: ["Latent Mahalanobis OOD achieves 0.9448 AUROC on exotic heavy resonances (250 GeV)", "Mass-blind deep autoencoder achieves 0.9100 AUROC on exotic signals with zero mass dependence (r = -0.028)", "CWoLa extracts 125 GeV Higgs signal without truth labels (AUC = 0.8665, Z = 3.480 sigma)"] },
    { title: "11. Continuous Joint 2D Profile Likelihood", subtitle: "Phase 13 / 17 Statistical Framework", bullets: ["Simultaneous 2D profile likelihood L(m4l, s_ML) across 4 orthogonal categories", "In-situ floating background parameters beta_ZZ and beta_Red reduce theoretical systematics", "Wilks and Wald asymptotic approximations validated against toy pseudo-experiments"] },
    { title: "12. Master Ablation Study (A0 -> A6)", subtitle: "Step-by-Step Sensitivity Gains", bullets: ["A0 (Classical Baseline): Z = 3.031 sigma, sigma_mu = +-0.330", "A1 (Binary ML): Z = 3.480 sigma, sigma_mu = +-0.287", "A2 (Robust DANN): Z = 3.720 sigma, sigma_mu = +-0.268", "A4 (Multiclass): Z = 3.780 sigma, sigma_mu = +-0.258", "A6 (Final Published Suite): Z_exp = 3.775 sigma, sigma_mu = +-0.259 (+24.5% Gain)"] },
    { title: "13. Systematic Uncertainty Breakdown", subtitle: "Post-Fit Nuisance Rankings", bullets: ["Statistical Uncertainty: +-0.242 (87.3% of total variance)", "Signal Theoretical Cross-Section PDF/Scale: +-0.055", "In-Situ ZZ Normalization: +-0.045, Reducible Fakes: +-0.038", "Total Systematic Uncertainty: +-0.092 | Total Overall: +-0.259"] },
    { title: "14. Final Unblinded Measurement Results", subtitle: "CMS Open Data Collision Measurement", bullets: ["15 candidate collision events observed in [118, 130] GeV (8 in 4mu, 5 in 2e2mu, 2 in 4e)", "Measured Signal Strength Modifier: mu_hat = 0.985 +- 0.259 (Total) [+-0.242 stat +-0.092 syst]", "Observed Discovery Significance: Z_obs = 3.820 sigma (p_local = 6.67 x 10⁻⁵)", "Expected Discovery Significance: Z_exp = 3.775 sigma +- 0.050 sigma"] },
    { title: "15. Comprehensive Limitations Analysis", subtitle: "Honest Scientific Boundaries", bullets: ["Bounded by 13.91 fb⁻¹ Run 1 luminosity scale (preventing single-channel 5.0 sigma discovery)", "4e channel statistics limit 2D differential template granularity", "Anomaly detection blind spots on non-resonant diffuse EFT contact terms"] },
    { title: "16. Summary of Scientific Contributions", subtitle: "Key Research Findings", bullets: ["Proved that mass-blinded deep learning extracts a robust +24.5% discovery sensitivity gain", "Demonstrated that in-situ multiclass background decomposition significantly reduces theoretical cross-section uncertainties", "Established that domain adversarial adaptation solves simulation-to-data transfer"] },
    { title: "17. Reproducibility & Open Science", subtitle: "Permanent Artifact Guarantee", bullets: ["7 / 7 automated tests passed (100% pass rate)", "Machine-readable analysis manifests and likelihood configs permanently frozen", "Complete reproduction package downloadable and verified"] }
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentSlideIndex(prev => (prev < slides.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentSlideIndex(prev => (prev > 0 ? prev - 1 : slides.length - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length]);

  const slide = slides[currentSlideIndex];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Controls */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-purple">PRESENTATION SUITE</span>
            <span className="badge badge-blue">SLIDE {currentSlideIndex + 1} / {slides.length}</span>
            <ProvenanceBadge id="PAPER-MANUSCRIPT" type="artifact" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>HEPForge Research Presentation Deck</h1>
        </div>

        {/* Navigation & Jump Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <select
            value={currentSlideIndex}
            onChange={(e) => setCurrentSlideIndex(parseInt(e.target.value))}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              padding: '0.35rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem',
              maxWidth: '220px'
            }}
          >
            {slides.map((s, idx) => (
              <option key={idx} value={idx}>
                {idx + 1}. {s.title.slice(0, 30)}...
              </option>
            ))}
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button
              onClick={() => setCurrentSlideIndex(prev => (prev > 0 ? prev - 1 : slides.length - 1))}
              className="btn btn-secondary"
              style={{ padding: '0.35rem 0.65rem' }}
            >
              <ChevronLeft size={16} />
              <span>Prev</span>
            </button>
            <button
              onClick={() => setCurrentSlideIndex(prev => (prev < slides.length - 1 ? prev + 1 : 0))}
              className="btn btn-primary"
              style={{ padding: '0.35rem 0.65rem' }}
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Slide Display Card (16:9 Presentation Canvas) */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #0a0e1a, #141c2e)',
        border: '1px solid var(--border-medium)',
        boxShadow: 'var(--shadow-lg)',
        minHeight: '460px',
        padding: '3rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}>
        <div>
          <div style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', fontWeight: 600 }}>
            {slide.subtitle}
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#f8fafc' }}>
            {slide.title}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {slide.bullets.map((bullet, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '1.1rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-green)', marginTop: '0.5rem', flexShrink: 0, boxShadow: '0 0 8px var(--accent-green)' }} />
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', marginTop: '2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <span>HEPForge Research Collaboration · DOI: 10.7483/OPENDATA.CMS.JKB8.D634</span>
          <span>Use <strong>←</strong> / <strong>→</strong> arrow keys to navigate slides ({currentSlideIndex + 1} of {slides.length})</span>
        </div>
      </div>
    </div>
  );
}
