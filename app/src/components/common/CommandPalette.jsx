import React, { useState, useEffect, useRef } from 'react';
import { Search, Command, BookOpen, Layers, BarChart2, Activity, ShieldCheck, Database, FileText, CheckCircle, Download, Sun, Moon, Terminal } from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, onSelectView, toggleTheme }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const baseCommands = [
    { id: 'observatory', title: 'Open Research Observatory', category: 'Navigation', icon: <Layers size={16} />, action: () => onSelectView('observatory'), shortcut: 'g o' },
    { id: 'provenance', title: 'Open Scientific Provenance Lineage Graph', category: 'Provenance', icon: <Activity size={16} />, action: () => onSelectView('provenance'), shortcut: 'g p' },
    { id: 'event-display', title: 'Open Real 4ℓ Collision Event Display', category: 'Physics', icon: <Activity size={16} />, action: () => onSelectView('event-display'), shortcut: 'g e' },
    { id: 'cutflow', title: 'Open Cut-Flow & Purity Visualizer', category: 'Physics', icon: <BarChart2 size={16} />, action: () => onSelectView('cutflow'), shortcut: 'g c' },
    { id: 'schema', title: 'Open Dataset Schema & Quality Center', category: 'Data Quality', icon: <Database size={16} />, action: () => onSelectView('schema'), shortcut: 'g d' },
    { id: 'model-lab', title: 'Open Model Comparison Lab & Ablation', category: 'Machine Learning', icon: <Layers size={16} />, action: () => onSelectView('model-lab'), shortcut: 'g m' },
    { id: 'anomaly', title: 'Open Anomaly & OOD Discovery Workspace', category: 'Machine Learning', icon: <ShieldCheck size={16} />, action: () => onSelectView('anomaly'), shortcut: 'g a' },
    { id: 'likelihood', title: 'Open Likelihood & Parameter Scan Explorer', category: 'Statistics', icon: <BarChart2 size={16} />, action: () => onSelectView('likelihood'), shortcut: 'g l' },
    { id: 'covariance', title: 'Open Covariance & Correlation Matrix', category: 'Statistics', icon: <Activity size={16} />, action: () => onSelectView('covariance'), shortcut: 'g v' },
    { id: 'hepdata', title: 'Open HEPData Scientific Tables', category: 'Artifacts', icon: <Database size={16} />, action: () => onSelectView('hepdata'), shortcut: 'g h' },
    { id: 'decisions', title: 'Open Decision Log & Assumption Registry', category: 'Registry', icon: <CheckCircle size={16} />, action: () => onSelectView('decisions'), shortcut: 'g r' },
    { id: 'reproduction', title: 'Open Pipeline Execution & Reproduction Center', category: 'Execution', icon: <Terminal size={16} />, action: () => onSelectView('reproduction'), shortcut: 'g x' },
    { id: 'paper', title: 'Open Formal Publication Manuscript', category: 'Publication', icon: <BookOpen size={16} />, action: () => onSelectView('paper'), shortcut: 'g p' },
    { id: 'slides', title: 'Open 18-Slide Research Presentation Deck', category: 'Publication', icon: <FileText size={16} />, action: () => onSelectView('slides'), shortcut: 'g s' },
    { id: 'theme-toggle', title: 'Toggle Dark / Light Theme Mode', category: 'System', icon: <Sun size={16} />, action: () => toggleTheme && toggleTheme(), shortcut: 't' }
  ];

  // Add Phase direct shortcuts (Phase 1 to 17)
  const phaseCommands = Array.from({ length: 17 }, (_, i) => ({
    id: `phase-${i + 1}`,
    title: `Navigate to Phase ${i + 1} Report`,
    category: 'Phases',
    icon: <Layers size={16} />,
    action: () => onSelectView('observatory'),
    shortcut: `Phase ${i + 1}`
  }));

  const allCommands = [...baseCommands, ...phaseCommands];

  const filtered = allCommands.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase()) ||
    c.shortcut.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose(prev => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        onClose(false);
      } else if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => (prev < filtered.length - 1 ? prev + 1 : 0));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => (prev > 0 ? prev - 1 : filtered.length - 1));
        } else if (e.key === 'Enter' && filtered[selectedIndex]) {
          e.preventDefault();
          filtered[selectedIndex].action();
          onClose(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, filtered, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 120,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: 'min(10vh, 60px)',
        paddingLeft: '1rem',
        paddingRight: '1rem'
      }}
      onClick={() => onClose(false)}
    >
      <div
        className="card"
        style={{
          width: '640px',
          maxWidth: '92vw',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-medium)',
          boxShadow: 'var(--shadow-lg)',
          padding: 0,
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1rem 1.25rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a workspace, model, phase number, or command..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '1rem',
              outline: 'none',
              fontFamily: 'var(--font-sans)'
            }}
          />
          <kbd style={{
            fontSize: '0.75rem',
            padding: '0.2rem 0.4rem',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '4px',
            color: 'var(--text-muted)'
          }}>ESC</kbd>
        </div>

        <div style={{ maxHeight: '420px', overflowY: 'auto', padding: '0.5rem' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No scientific workspaces or commands match "{query}"
            </div>
          ) : (
            filtered.map((c, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <div
                  key={c.id}
                  onClick={() => {
                    c.action();
                    onClose(false);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    background: isSelected ? 'rgba(40, 167, 69, 0.15)' : 'transparent',
                    border: `1px solid ${isSelected ? 'var(--accent-green)' : 'transparent'}`,
                    transition: 'all 0.1s ease',
                    color: 'var(--text-primary)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ color: isSelected ? '#4ade80' : 'var(--text-muted)' }}>{c.icon}</div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: isSelected ? '#ffffff' : 'var(--text-primary)' }}>{c.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.category}</div>
                    </div>
                  </div>
                  <span className="badge" style={{ background: 'var(--bg-tertiary)', color: isSelected ? '#4ade80' : 'var(--text-muted)' }}>
                    {c.shortcut}
                  </span>
                </div>
              );
            })
          )}
        </div>

        <div style={{
          padding: '0.6rem 1rem',
          background: 'var(--bg-tertiary)',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          color: 'var(--text-muted)'
        }}>
          <span>Use <strong>↑</strong> <strong>↓</strong> arrows to navigate</span>
          <span>Press <strong>Enter</strong> to select</span>
        </div>
      </div>
    </div>
  );
}
