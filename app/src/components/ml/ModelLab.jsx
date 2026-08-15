import React, { useState } from 'react';
import { Layers, Activity, ShieldCheck, Zap, Award, CheckCircle2, ChevronRight, ArrowUpDown, ArrowRight } from 'lucide-react';
import modelData from '../../data/model_benchmarks.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function ModelLab({ onNavigate }) {
  const [selectedModelId, setSelectedModelId] = useState('DANN_MULTICLASS');
  const [ablationSortField, setAblationSortField] = useState('stage');
  const [ablationSortAsc, setAblationSortAsc] = useState(true);

  const { models, ablation } = modelData;
  const selectedModel = models.find(m => m.id === selectedModelId) || models[0];
  const baselineModel = models.find(m => m.id === 'CLASSICAL') || models[0];

  const handleAblationSort = (field) => {
    if (ablationSortField === field) {
      setAblationSortAsc(!ablationSortAsc);
    } else {
      setAblationSortField(field);
      setAblationSortAsc(true);
    }
  };

  const sortedAblation = [...ablation].sort((a, b) => {
    let valA = a[ablationSortField];
    let valB = b[ablationSortField];
    if (typeof valA === 'string') {
      return ablationSortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return ablationSortAsc ? valA - valB : valB - valA;
  });

  const deltaZ = (selectedModel.z_exp - baselineModel.z_exp).toFixed(3);
  const deltaAUC = (selectedModel.auc - baselineModel.auc).toFixed(3);
  const precisionImprovement = (((baselineModel.sigma_mu - selectedModel.sigma_mu) / baselineModel.sigma_mu) * 100).toFixed(1);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-purple">ML WORKBENCH</span>
            <span className="badge badge-green">PARETO OPTIMIZATION</span>
            <ProvenanceBadge id="MODEL-DANN-01" type="model" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Model Comparison Lab</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Comprehensive evaluation of tabular, deep, structured, adversarial, and ensemble architectures across ROC AUC, inference sensitivity (Z), robustness, and latency.
          </p>
        </div>
      </div>

      {/* Model Cards Selector Grid */}
      <div className="grid-3">
        {models.map((m) => {
          const isSelected = selectedModelId === m.id;
          return (
            <div
              key={m.id}
              className="card"
              onClick={() => setSelectedModelId(m.id)}
              style={{
                cursor: 'pointer',
                background: isSelected ? 'rgba(168, 85, 247, 0.12)' : 'var(--bg-card)',
                borderColor: isSelected ? 'var(--accent-purple)' : 'var(--border-subtle)',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge badge-purple" style={{ fontSize: '0.65rem' }}>{m.type}</span>
                <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>{m.status}</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>{m.name}</h3>

              <div className="grid-2" style={{ gap: '0.5rem', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                <div>ROC AUC: <strong style={{ color: '#38bdf8' }}>{m.auc}</strong></div>
                <div>Inference Z: <strong style={{ color: '#4ade80' }}>{m.z_exp}σ</strong></div>
                <div>Latency: <span>{m.latency_ms} ms</span></div>
                <div>Params: <span>{m.params.toLocaleString()}</span></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Head-to-Head Comparison Panel */}
      <div className="card" style={{ background: 'var(--bg-secondary)' }}>
        <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <span className="badge badge-purple" style={{ marginBottom: '0.25rem' }}>HEAD-TO-HEAD COMPARISON</span>
            <h3 style={{ fontSize: '1.2rem' }}>
              {selectedModel.name} <span style={{ color: 'var(--text-muted)' }}>vs</span> {baselineModel.name}
            </h3>
          </div>
          <span className="badge badge-green">{selectedModel.robustness} Robustness</span>
        </div>

        <div className="grid-3">
          <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-green)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Discovery Significance Gain (ΔZ)</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
              +{deltaZ} σ
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              From {baselineModel.z_exp}σ to {selectedModel.z_exp}σ
            </div>
          </div>

          <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-blue)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Classification ROC Gain (ΔAUC)</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>
              +{deltaAUC}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              From {baselineModel.auc} to {selectedModel.auc}
            </div>
          </div>

          <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-orange)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Parameter Precision Improvement</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#fb923c' }}>
              +{precisionImprovement}%
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              σ_μ: ±{baselineModel.sigma_mu} → ±{selectedModel.sigma_mu}
            </div>
          </div>
        </div>
      </div>

      {/* Master Ablation Study Ledger */}
      <div className="card">
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={18} color="var(--accent-green)" />
          <span>Master Ablation Progression (A0 → A6)</span>
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Progressive measurement of discovery significance and parameter precision across each layer of the HEPForge framework.
        </p>

        <div className="table-responsive-container">
          <table className="scientific-table">
            <thead>
              <tr>
                <th onClick={() => handleAblationSort('stage')} style={{ cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>Stage</span>
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th>Configuration</th>
                <th onClick={() => handleAblationSort('z_exp')} style={{ cursor: 'pointer' }}>Expected Z</th>
                <th onClick={() => handleAblationSort('z_obs')} style={{ cursor: 'pointer' }}>Observed Z</th>
                <th onClick={() => handleAblationSort('sigma_mu')} style={{ cursor: 'pointer' }}>Precision σ_μ</th>
                <th>Relative Gain</th>
                <th>Robust Under Shifts?</th>
                <th>Data/MC Validated?</th>
              </tr>
            </thead>
            <tbody>
              {sortedAblation.map((a) => (
                <tr key={a.stage}>
                  <td style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-purple)' }}>
                    {a.stage}
                  </td>
                  <td style={{ fontWeight: 600 }}>{a.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#4ade80', fontWeight: 700 }}>{a.z_exp} σ</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>{a.z_obs} σ</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>± {a.sigma_mu}</td>
                  <td>
                    <span className="badge badge-orange" style={{ fontSize: '0.7rem' }}>{a.gain}</span>
                  </td>
                  <td>
                    {a.robust ? <span className="badge badge-green">✓ ROBUST</span> : <span className="badge" style={{ color: 'var(--accent-red)' }}>✗ UNSTABLE</span>}
                  </td>
                  <td>
                    {a.dataValidated ? <span className="badge badge-blue">✓ VALIDATED</span> : <span className="badge" style={{ color: 'var(--text-muted)' }}>UNADAPTED</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
