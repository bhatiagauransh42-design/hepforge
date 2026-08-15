import React from 'react';
import { ShieldCheck, Activity, Search, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function AnomalyExplorer() {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-purple">UNSUPERVISED & OOD DISCOVERY</span>
            <span className="badge badge-green">MASS-BLIND HUNTING</span>
            <ProvenanceBadge id="MODEL-MAHAL-01" type="model" />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Out-of-Distribution & Anomaly Detection Workspace</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Model-independent discovery framework using class-conditional latent Mahalanobis distance, mass-blind deep autoencoders, and CWoLa weak supervision.
          </p>
        </div>
      </div>

      {/* Discovery Modalities Grid */}
      <div className="grid-3">
        {/* Latent Mahalanobis OOD */}
        <div className="card" style={{ borderLeft: '4px solid var(--accent-blue)' }}>
          <div className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>OOD DETECTION ENGINE</div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Latent Mahalanobis OOD</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Measures distance d_M(z) to Standard Model cluster centroids in deep bottleneck feature space.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
            <div>Exotic Resonance AUROC: <strong style={{ color: '#38bdf8' }}>0.9448 ± 0.0035</strong></div>
            <div>Calorimeter Sparks AUROC: <strong style={{ color: '#4ade80' }}>1.0000 (Perfect)</strong></div>
            <div>False Alarm Rate (SM): <strong>2.1% at 95% TPR</strong></div>
          </div>
        </div>

        {/* Deep Autoencoder Reconstruction */}
        <div className="card" style={{ borderLeft: '4px solid var(--accent-purple)' }}>
          <div className="badge badge-purple" style={{ marginBottom: '0.5rem' }}>ANOMALY DETECTION</div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Mass-Blind Autoencoder</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Reconstruction error A(x) = ||x - x̂||² trained exclusively on mass-blinded background sidebands.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
            <div>Exotic Signal AUROC: <strong style={{ color: '#c084fc' }}>0.9100 ± 0.0040</strong></div>
            <div>Correlation with m4l: <strong style={{ color: '#4ade80' }}>r = -0.0282 (Independent)</strong></div>
            <div>Sideband KS-Test: <strong>p_KS = 0.915</strong></div>
          </div>
        </div>

        {/* CWoLa Weak Supervision */}
        <div className="card" style={{ borderLeft: '4px solid var(--accent-green)' }}>
          <div className="badge badge-green" style={{ marginBottom: '0.5rem' }}>WEAK SUPERVISION</div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Classification Without Labels</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Extracts unknown resonant signals from mixed sample mass partitions without event truth labels.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
            <div>Known Higgs Recovery: <strong style={{ color: '#4ade80' }}>AUC = 0.8665 (Label-Free)</strong></div>
            <div>Discovery Significance: <strong style={{ color: '#4ade80' }}>Z = 3.480 σ</strong></div>
            <div>Heavy Scalar Test (250 GeV): <strong>AUC = 0.8850</strong></div>
          </div>
        </div>
      </div>

      {/* Discovery Complementarity Matrix */}
      <div className="card">
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Master Discovery Complementarity Matrix</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Resolving discovery blind spots across different hypothetical physics scenarios.
        </p>

        <div className="table-responsive-container">
          <table className="scientific-table">
            <thead>
              <tr>
                <th>Physics Scenario</th>
                <th>Supervised DANN</th>
                <th>Latent OOD</th>
                <th>Deep Autoencoder</th>
                <th>CWoLa Weak Supervision</th>
                <th>Combined Suite</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>Known Standard Model Higgs (125 GeV)</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>0.99 (Optimal)</td>
                <td>0.45 (Blind)</td>
                <td>0.55 (Mild)</td>
                <td style={{ color: '#34d399' }}>0.88 (High)</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>0.99</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Shifted Scalar Resonance (135 GeV)</td>
                <td>0.65</td>
                <td>0.62</td>
                <td>0.72</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>0.84 (Superior)</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>0.88</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Exotic Heavy Resonance (250 GeV)</td>
                <td style={{ color: 'var(--accent-red)' }}>0.32 (Blind Spot)</td>
                <td style={{ color: '#38bdf8', fontWeight: 700 }}>0.94 (Optimal)</td>
                <td style={{ color: '#a78bfa', fontWeight: 700 }}>0.91 (High)</td>
                <td>0.78</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>0.95</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Detector Noise / Sparks / Artifacts</td>
                <td>0.40</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>1.00 (Perfect)</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>0.98 (Perfect)</td>
                <td>0.30</td>
                <td style={{ color: '#34d399', fontWeight: 700 }}>1.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
