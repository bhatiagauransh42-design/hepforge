import React from 'react';
import { Layers, Activity, ShieldCheck, Database, FileText, ChevronRight, Award, CheckCircle2, ArrowUpRight } from 'lucide-react';
import observatoryData from '../../data/observatory_data.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function ResearchObservatory({ onNavigate }) {
  const { primaryResult, phases } = observatoryData;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Top Banner: Core Scientific Finding */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, rgba(40, 167, 69, 0.15), rgba(16, 21, 34, 0.9))',
        borderColor: 'var(--accent-green)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span className="badge badge-green">UNBLINDED COLLISION MEASUREMENT</span>
              <span className="badge badge-blue">CERN CMS OPEN DATA (13.91 fb⁻¹)</span>
              <ProvenanceBadge id="RES-FINAL-UNBLINDED" type="result" onNavigate={() => onNavigate('provenance')} />
            </div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
              Measurement of H → ZZ* → 4ℓ Signal Strength
            </h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '850px', fontSize: '0.95rem' }}>
              An independent research investigation combining mass-blinded deep learning, in-situ background decomposition, and domain adversarial adaptation to extract maximum statistical sensitivity from CMS Run 1 collision data without mass sculpting.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => onNavigate('likelihood')} className="btn btn-primary">
              <Activity size={16} />
              <span>Likelihood Explorer</span>
            </button>
            <button onClick={() => onNavigate('paper')} className="btn btn-secondary">
              <FileText size={16} />
              <span>Read Manuscript</span>
            </button>
          </div>
        </div>

        {/* Primary Metric Grid */}
        <div className="grid-4" style={{ marginTop: '2rem' }}>
          <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-green)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Signal Strength Modifier μ̂
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', margin: '0.4rem 0', color: '#4ade80' }}>
              {primaryResult.mu_hat} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>± {primaryResult.sigma_tot}</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              ± {primaryResult.sigma_stat} (stat) ± {primaryResult.sigma_syst} (syst)
            </div>
          </div>

          <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-blue)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Observed Significance
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', margin: '0.4rem 0', color: '#38bdf8' }}>
              {primaryResult.z_obs} σ
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Local p-value: {primaryResult.p_local.toExponential(2)}
            </div>
          </div>

          <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-purple)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Expected Significance
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', margin: '0.4rem 0', color: '#c084fc' }}>
              {primaryResult.z_exp} σ
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Under Standard Model (μ = 1.0)
            </div>
          </div>

          <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-orange)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Gain Over Classical Baseline
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', margin: '0.4rem 0', color: '#fb923c' }}>
              +{primaryResult.gain_pct}%
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              ΔZ = +{primaryResult.delta_z}σ (from {primaryResult.z_classical}σ)
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Tiles */}
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Layers size={20} color="var(--accent-blue)" />
          <span>Scientific Workspaces</span>
        </h2>
        <div className="grid-3">
          <div className="card card-interactive" onClick={() => onNavigate('event-display')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div className="badge badge-blue">PHYSICS ENGINE</div>
              <ArrowUpRight size={18} color="var(--text-muted)" />
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Real 4ℓ Collision Event Display</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Interactive 2D transverse and 3D detector views of reconstructed collision events in the 125 GeV Higgs resonance.
            </p>
          </div>

          <div className="card card-interactive" onClick={() => onNavigate('model-lab')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div className="badge badge-purple">ML WORKBENCH</div>
              <ArrowUpRight size={18} color="var(--text-muted)" />
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Model Comparison Lab</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Multi-model Pareto benchmarks comparing Classical, GBDT, ResNet, GNN, and DANN models across AUC, inference Z, and latency.
            </p>
          </div>

          <div className="card card-interactive" onClick={() => onNavigate('provenance')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div className="badge badge-green">TRACEABILITY</div>
              <ArrowUpRight size={18} color="var(--text-muted)" />
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Scientific Provenance Graph</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Full interactive DAG tracing all 17 phases from raw CMS Open Data files through models to final publication results.
            </p>
          </div>
        </div>
      </div>

      {/* 17 Phases Interactive Roadmap */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Project Roadmap & Phase Ledger</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              All 17 research phases completed, audited, empirically validated, and permanently frozen.
            </p>
          </div>
          <span className="badge badge-green">
            <CheckCircle2 size={14} />
            <span>17 / 17 Phases Complete</span>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {phases.map((p) => (
            <div
              key={p.phase}
              className="card-interactive"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.85rem 1rem',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                flexWrap: 'wrap',
                gap: '0.75rem',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-medium)';
                e.currentTarget.style.background = 'var(--bg-card-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.background = 'var(--bg-secondary)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '240px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'var(--accent-green-subtle)',
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-mono)',
                  flexShrink: 0
                }}>
                  {p.phase}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Phase {p.phase}: {p.name}</span>
                    <span className="badge badge-green" style={{ fontSize: '0.62rem' }}>{p.tag}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    {p.summary}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto' }}>
                <span className="badge badge-purple" style={{ fontSize: '0.72rem' }}>
                  {p.keyMetric}
                </span>
                <ChevronRight size={16} color="var(--text-muted)" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
