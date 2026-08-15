import React, { useState } from 'react';
import { Activity, BarChart2, CheckCircle2, ChevronRight, Sliders, RotateCcw } from 'lucide-react';
import likelihoodData from '../../data/likelihood_data.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function LikelihoodExplorer({ onNavigate }) {
  const [paramMode, setParamMode] = useState('mu'); // 'mu', 'beta_zz', 'beta_red'
  const [paramVal, setParamVal] = useState(0.985);
  const { nuisances } = likelihoodData;

  // Handle switching parameter modes
  const handleModeChange = (mode) => {
    setParamMode(mode);
    if (mode === 'mu') setParamVal(0.985);
    else if (mode === 'beta_zz') setParamVal(1.000);
    else setParamVal(1.000);
  };

  // Profile Likelihood values calculation
  let currentNll = 0;
  let paramLabel = 'Signal Strength Modifier (μ)';
  let nominalBest = 0.985;
  let nominalUnc = 0.259;
  let minVal = 0.0;
  let maxVal = 2.0;
  let stepVal = 0.01;
  let ci68 = '[0.726, 1.244]';
  let ci95 = '[0.467, 1.503]';

  if (paramMode === 'mu') {
    currentNll = ((paramVal - 0.985) ** 2) / (2 * (0.259 ** 2));
    paramLabel = 'Signal Strength Modifier (μ)';
    nominalBest = 0.985;
    nominalUnc = 0.259;
    minVal = 0.0;
    maxVal = 2.0;
    ci68 = '[0.726, 1.244]';
    ci95 = '[0.467, 1.503]';
  } else if (paramMode === 'beta_zz') {
    currentNll = ((paramVal - 1.000) ** 2) / (2 * (0.055 ** 2));
    paramLabel = 'ZZ Continuum Normalization (β_ZZ)';
    nominalBest = 1.000;
    nominalUnc = 0.055;
    minVal = 0.6;
    maxVal = 1.4;
    ci68 = '[0.945, 1.055]';
    ci95 = '[0.890, 1.110]';
  } else {
    currentNll = ((paramVal - 1.000) ** 2) / (2 * (0.120 ** 2));
    paramLabel = 'Reducible Fakes Normalization (β_Red)';
    nominalBest = 1.000;
    nominalUnc = 0.120;
    minVal = 0.4;
    maxVal = 1.6;
    ci68 = '[0.880, 1.120]';
    ci95 = '[0.760, 1.240]';
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-green">STATISTICAL WORKSPACE</span>
            <span className="badge badge-blue">CONTINUOUS JOINT 2D PROFILE LIKELIHOOD</span>
            <ProvenanceBadge id="LIKELIHOOD-2D-JOINT" type="analysis" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Likelihood & Parameter Scan Explorer</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Interactive exploration of profile likelihood functions L(m4l, s_ML) and systematic nuisance parameter impacts on fitted physics parameters.
          </p>
        </div>

        {/* Parameter Switcher Tabs */}
        <div style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '0.25rem', borderRadius: 'var(--radius-sm)' }}>
          <button
            onClick={() => handleModeChange('mu')}
            className="btn btn-outline"
            style={{
              padding: '0.35rem 0.75rem',
              fontSize: '0.8rem',
              background: paramMode === 'mu' ? 'var(--accent-green)' : 'transparent',
              color: paramMode === 'mu' ? '#fff' : 'var(--text-secondary)'
            }}
          >
            Scan μ (Signal)
          </button>
          <button
            onClick={() => handleModeChange('beta_zz')}
            className="btn btn-outline"
            style={{
              padding: '0.35rem 0.75rem',
              fontSize: '0.8rem',
              background: paramMode === 'beta_zz' ? 'var(--accent-green)' : 'transparent',
              color: paramMode === 'beta_zz' ? '#fff' : 'var(--text-secondary)'
            }}
          >
            Scan β_ZZ (Continuum)
          </button>
          <button
            onClick={() => handleModeChange('beta_red')}
            className="btn btn-outline"
            style={{
              padding: '0.35rem 0.75rem',
              fontSize: '0.8rem',
              background: paramMode === 'beta_red' ? 'var(--accent-green)' : 'transparent',
              color: paramMode === 'beta_red' ? '#fff' : 'var(--text-secondary)'
            }}
          >
            Scan β_Red (Fakes)
          </button>
        </div>
      </div>

      {/* Main Interactive Scanner Grid */}
      <div className="grid-responsive-1-1">
        {/* Interactive Likelihood Curve & Slider */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h2 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={18} color="var(--accent-green)" />
              <span>Profile Likelihood Scan: -2Δln L({paramMode === 'mu' ? 'μ' : paramMode === 'beta_zz' ? 'β_ZZ' : 'β_Red'})</span>
            </h2>
            <button onClick={() => setParamVal(nominalBest)} className="btn btn-outline" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }} title="Reset to Best Fit">
              <RotateCcw size={12} />
              <span>Best Fit</span>
            </button>
          </div>

          <div style={{ margin: '1.5rem 0', padding: '1.25rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
              <span>{paramLabel}:</span>
              <strong style={{ fontFamily: 'var(--font-mono)', color: '#4ade80', fontSize: '1.15rem' }}>
                {paramVal.toFixed(3)}
              </strong>
            </div>
            <input
              type="range"
              min={minVal}
              max={maxVal}
              step={stepVal}
              value={paramVal}
              onChange={(e) => setParamVal(parseFloat(e.target.value))}
              style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent-green)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              <span>{minVal.toFixed(2)}</span>
              <span>Nominal: {nominalBest.toFixed(3)}</span>
              <span>{maxVal.toFixed(2)}</span>
            </div>
          </div>

          {/* Real-time Likelihood State Display */}
          <div className="grid-2">
            <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-green)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>-2Δln L Value</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
                {currentNll.toFixed(3)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {currentNll <= 1.0 ? `✓ Inside 68% CL ${ci68}` : currentNll <= 3.84 ? `✓ Inside 95% CL ${ci95}` : 'Excluded at >95% CL'}
              </div>
            </div>

            <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-blue)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Best-Fit Constraint</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>
                {nominalBest} <span style={{ fontSize: '0.9rem' }}>± {nominalUnc}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                1σ Profile Interval: {ci68}
              </div>
            </div>
          </div>
        </div>

        {/* Nuisance Parameter Impact Tornado Table */}
        <div className="card" style={{ background: 'var(--bg-secondary)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Systematic Nuisance Impacts on μ̂</h3>
          <div className="table-responsive-container">
            <table className="scientific-table" style={{ fontSize: '0.8rem' }}>
              <thead>
                <tr>
                  <th>Nuisance Source</th>
                  <th>Type</th>
                  <th>Post-Fit Constraint</th>
                  <th>Impact Δμ̂</th>
                </tr>
              </thead>
              <tbody>
                {nuisances.map((n) => (
                  <tr key={n.name}>
                    <td style={{ fontWeight: 600 }}>{n.name}</td>
                    <td>
                      <span className="badge" style={{ fontSize: '0.65rem', background: 'var(--bg-tertiary)' }}>
                        {n.type}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{n.postfit}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: n.impact > 0.1 ? '#4ade80' : 'var(--text-primary)', fontWeight: 700 }}>
                      ± {n.impact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
