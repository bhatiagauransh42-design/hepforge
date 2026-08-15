import React, { useState } from 'react';
import { BarChart2, Filter, Layers, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import cutflowData from '../../data/cutflow_data.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function CutFlowVisualizer() {
  const [selectedStageIndex, setSelectedStageIndex] = useState(cutflowData.length - 1);
  const stage = cutflowData[selectedStageIndex];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-green">SELECTION FLOW</span>
            <span className="badge badge-blue">CLASSICAL & ML PURITY EVOLUTION</span>
            <ProvenanceBadge id="ANA-CLASS-CUT-01" type="analysis" />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Cut Flow & Purity Visualizer</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Step-by-step evolution of signal efficiency (ε_S), background rejection (R_B), and signal-to-background ratio (S/B) across physics selection cuts.
          </p>
        </div>
      </div>

      {/* Main Grid: Cut-Flow Stages List + Detailed Stage Inspector */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.1fr 0.9fr' }}>
        {/* Progressive Stages Visualizer */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18} color="var(--accent-blue)" />
            <span>Selection Stages Flow</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {cutflowData.map((s, idx) => {
              const isSelected = selectedStageIndex === idx;
              const maxYield = cutflowData[0].signalYield + cutflowData[0].backgroundYield;
              const totalYield = s.signalYield + s.backgroundYield;
              const barWidth = Math.max(12, (totalYield / maxYield) * 100);

              return (
                <div
                  key={s.stage}
                  onClick={() => setSelectedStageIndex(idx)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0.85rem 1rem',
                    background: isSelected ? 'rgba(56, 189, 248, 0.12)' : 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${isSelected ? 'var(--accent-blue)' : 'var(--border-subtle)'}`,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      {idx + 1}. {s.stage}
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
                        ε = {(s.efficiency * 100).toFixed(1)}%
                      </span>
                      <span className="badge badge-purple" style={{ fontSize: '0.65rem' }}>
                        S/B = {s.sbRatio.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Relative Yield Bar */}
                  <div style={{ height: '6px', width: '100%', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${barWidth}%`,
                      background: 'linear-gradient(90deg, #4ade80, #38bdf8)',
                      borderRadius: '3px'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Detail Inspector */}
        <div className="card" style={{ background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <div className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>STAGE {selectedStageIndex + 1} INSPECTOR</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{stage.stage}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{stage.description}</p>
          </div>

          <div className="grid-2">
            <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-green)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Signal Yield (H → 4ℓ)</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
                {stage.signalYield.toLocaleString()}
              </div>
            </div>

            <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-orange)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Background Yield</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#fb923c' }}>
                {stage.backgroundYield.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="card" style={{ background: 'var(--bg-tertiary)' }}>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Physics Performance Metrics
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Signal Efficiency (ε_S):</span>
                <strong>{(stage.efficiency * 100).toFixed(2)}%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Signal-to-Background (S/B):</span>
                <strong style={{ color: '#4ade80' }}>{stage.sbRatio.toFixed(3)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Background Rejection (R_B):</span>
                <strong>{(100 - (stage.backgroundYield / cutflowData[0].backgroundYield) * 100).toFixed(1)}%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
