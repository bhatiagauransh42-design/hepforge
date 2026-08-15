import React, { useState } from 'react';
import { Grid, Eye, Sliders, CheckCircle2, Download } from 'lucide-react';
import likelihoodData from '../../data/likelihood_data.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function CovarianceViewer({ onNavigate }) {
  const { covarianceVariables, correlationMatrix } = likelihoodData;
  const [hoveredCell, setHoveredCell] = useState(null);
  const [matrixMode, setMatrixMode] = useState('correlation'); // 'correlation' or 'covariance'

  // Parameter uncertainties: [mu: 0.259, beta_ZZ: 0.055, beta_Red: 0.120, lumi: 0.026, lep_eff: 0.024, lep_scale: 0.014, pdf_sig: 0.068]
  const sigmas = [0.259, 0.055, 0.120, 0.026, 0.024, 0.014, 0.068];

  const getMatrixValue = (i, j) => {
    const rho = correlationMatrix[i][j];
    if (matrixMode === 'correlation') return rho;
    return rho * sigmas[i] * sigmas[j];
  };

  const getHeatmapColor = (val) => {
    if (matrixMode === 'correlation') {
      if (val === 1.0) return 'rgba(40, 167, 69, 0.85)';
      if (val > 0) return `rgba(56, 189, 248, ${Math.min(0.85, val * 2.5)})`;
      return `rgba(248, 113, 113, ${Math.min(0.85, Math.abs(val) * 2.5)})`;
    } else {
      const maxCov = 0.067; // 0.259^2
      const norm = Math.min(1.0, Math.abs(val) / maxCov);
      return val >= 0 ? `rgba(56, 189, 248, ${Math.max(0.15, norm * 0.9)})` : `rgba(248, 113, 113, ${Math.max(0.15, norm * 0.9)})`;
    }
  };

  const handleExportCSV = () => {
    const headers = ["Variable", ...covarianceVariables].join(",");
    const rows = covarianceVariables.map((v, i) => [
      v,
      ...covarianceVariables.map((_, j) => getMatrixValue(i, j).toFixed(5))
    ].join(","));
    const dataStr = "data:text/csv;charset=utf-8," + encodeURIComponent([headers, ...rows].join("\n"));
    const anchor = document.createElement('a');
    anchor.setAttribute("href", dataStr);
    anchor.setAttribute("download", `HEPForge_${matrixMode}_matrix_${Date.now()}.csv`);
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-purple">STATISTICAL COVARIANCE</span>
            <span className="badge badge-blue">POST-FIT SYSTEMATIC STRUCTURE</span>
            <ProvenanceBadge id="LIKELIHOOD-2D-JOINT" type="analysis" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Covariance & Correlation Matrix Explorer</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Post-fit systematic parameter covariance and correlation matrix showing in-situ background couplings and constraints.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Mode Switcher */}
          <div style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '0.2rem', borderRadius: 'var(--radius-sm)' }}>
            <button
              onClick={() => setMatrixMode('correlation')}
              className="btn btn-outline"
              style={{
                padding: '0.35rem 0.65rem',
                fontSize: '0.8rem',
                background: matrixMode === 'correlation' ? 'var(--accent-purple)' : 'transparent',
                color: matrixMode === 'correlation' ? '#fff' : 'var(--text-secondary)'
              }}
            >
              Correlations (ρ_ij)
            </button>
            <button
              onClick={() => setMatrixMode('covariance')}
              className="btn btn-outline"
              style={{
                padding: '0.35rem 0.65rem',
                fontSize: '0.8rem',
                background: matrixMode === 'covariance' ? 'var(--accent-purple)' : 'transparent',
                color: matrixMode === 'covariance' ? '#fff' : 'var(--text-secondary)'
              }}
            >
              Covariance (V_ij)
            </button>
          </div>

          <button onClick={handleExportCSV} className="btn btn-secondary">
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Heatmap + Cell Inspector */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
        {/* Heatmap Grid */}
        <div className="card" style={{ overflowX: 'auto' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Grid size={18} color="var(--accent-blue)" />
            <span>{matrixMode === 'correlation' ? 'Correlation Matrix (ρ_ij)' : 'Covariance Matrix (V_ij)'} ({covarianceVariables.length} × {covarianceVariables.length})</span>
          </h2>

          <div style={{ display: 'inline-block', minWidth: '420px' }}>
            {/* Header Row */}
            <div style={{ display: 'flex', marginLeft: '90px', marginBottom: '4px' }}>
              {covarianceVariables.map((v, j) => (
                <div key={j} style={{ width: '54px', textAlign: 'center', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                  {v}
                </div>
              ))}
            </div>

            {/* Matrix Rows */}
            {covarianceVariables.map((vRow, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                <div style={{ width: '90px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', textAlign: 'right', paddingRight: '8px' }}>
                  {vRow}
                </div>
                {covarianceVariables.map((vCol, j) => {
                  const val = getMatrixValue(i, j);
                  const isHovered = hoveredCell && (hoveredCell.row === i || hoveredCell.col === j);
                  const isTarget = hoveredCell && hoveredCell.row === i && hoveredCell.col === j;

                  return (
                    <div
                      key={j}
                      onMouseEnter={() => setHoveredCell({ row: i, col: j, val, var1: covarianceVariables[i], var2: covarianceVariables[j] })}
                      onMouseLeave={() => setHoveredCell(null)}
                      style={{
                        width: '54px',
                        height: '42px',
                        background: getHeatmapColor(val),
                        borderRadius: '3px',
                        marginRight: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 600,
                        color: '#ffffff',
                        cursor: 'pointer',
                        border: isTarget ? '2px solid #ffffff' : isHovered ? '1px solid rgba(255, 255, 255, 0.4)' : '1px solid transparent',
                        transition: 'all 0.1s ease'
                      }}
                    >
                      {matrixMode === 'correlation' ? val.toFixed(2) : (val * 1000).toFixed(1)}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {matrixMode === 'covariance' && (
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              * Covariance elements scaled by 10³ for readability.
            </div>
          )}
        </div>

        {/* Correlation Inspector Card */}
        <div className="card" style={{ background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <div className="badge badge-purple" style={{ marginBottom: '0.5rem' }}>COVARIANCE INSPECTOR</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Matrix Element Inspector</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Hover over matrix cells to inspect parameter couplings and statistical dependencies.
            </p>
          </div>

          {hoveredCell ? (
            <div className="card" style={{ background: 'var(--bg-tertiary)', borderLeft: '3px solid var(--accent-blue)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Coupling Pair</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--font-mono)', margin: '0.3rem 0' }}>
                {hoveredCell.var1} ↔ {hoveredCell.var2}
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: hoveredCell.val >= 0 ? '#4ade80' : '#f87171' }}>
                {matrixMode === 'correlation' ? `ρ = ${hoveredCell.val.toFixed(3)}` : `V = ${hoveredCell.val.toExponential(3)}`}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                {hoveredCell.row === hoveredCell.col ? 'Self-variance parameter (Diagonal)' : Math.abs(hoveredCell.val) < 0.05 ? 'Statistically decoupled systematic nuisance' : hoveredCell.val < 0 ? 'Anti-correlated in-situ constraint' : 'Positive systematic correlation'}
              </div>
            </div>
          ) : (
            <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              Hover over any matrix element to inspect detailed post-fit parameter correlation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
