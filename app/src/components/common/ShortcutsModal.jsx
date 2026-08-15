import React, { useEffect } from 'react';
import { Command, X, Keyboard } from 'lucide-react';

export default function ShortcutsModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + K / ⌘K', desc: 'Open Global Command Palette' },
    { key: '/', desc: 'Focus Workspace Search / Filter' },
    { key: '?', desc: 'Open Keyboard Shortcuts Help' },
    { key: 'Esc', desc: 'Close Modals / Drawers' },
    { key: 'g o', desc: 'Navigate to Research Observatory' },
    { key: 'g p', desc: 'Navigate to Provenance Graph' },
    { key: 'g e', desc: 'Navigate to 4ℓ Collision Event Display' },
    { key: 'g c', desc: 'Navigate to Cut-Flow Visualizer' },
    { key: 'g d', desc: 'Navigate to Dataset Schema & Quality' },
    { key: 'g m', desc: 'Navigate to Model Comparison Lab' },
    { key: 'g a', desc: 'Navigate to Anomaly & OOD Discovery' },
    { key: 'g l', desc: 'Navigate to Likelihood & Parameter Scan' },
    { key: 'g v', desc: 'Navigate to Covariance & Correlations' },
    { key: 'g h', desc: 'Navigate to HEPData Scientific Tables' },
    { key: 'g r', desc: 'Navigate to Decision & Assumption Registry' },
    { key: 'g x', desc: 'Navigate to Pipeline Reproduction Center' },
    { key: 'g s', desc: 'Navigate to Research Slide Deck' }
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 110,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{
          width: '560px',
          maxWidth: '90vw',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-medium)',
          boxShadow: 'var(--shadow-lg)',
          padding: '1.75rem',
          maxHeight: '85vh',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Keyboard size={20} color="var(--accent-green)" />
            <h2 style={{ fontSize: '1.2rem' }}>Keyboard Shortcuts</h2>
          </div>
          <button onClick={onClose} className="btn btn-outline" style={{ padding: '0.25rem' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {shortcuts.map((s, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.4rem 0.5rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-tertiary)', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.desc}</span>
              <kbd style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-medium)',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--accent-green)'
              }}>
                {s.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
