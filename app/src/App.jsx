import React, { useState, useEffect } from 'react';
import {
  Layers, Activity, ShieldCheck, Database, FileText, BookOpen,
  BarChart2, CheckCircle2, Search, Sun, Moon, Menu, X, GitCommit, Keyboard
} from 'lucide-react';

import ErrorBoundary from './components/common/ErrorBoundary';
import CommandPalette from './components/common/CommandPalette';
import ShortcutsModal from './components/common/ShortcutsModal';
import ResearchObservatory from './components/observatory/ResearchObservatory';
import ProvenanceExplorer from './components/provenance/ProvenanceExplorer';
import EventDisplay from './components/physics/EventDisplay';
import CutFlowVisualizer from './components/physics/CutFlowVisualizer';
import SchemaExplorer from './components/physics/SchemaExplorer';
import ModelLab from './components/ml/ModelLab';
import AnomalyExplorer from './components/ml/AnomalyExplorer';
import LikelihoodExplorer from './components/statistics/LikelihoodExplorer';
import CovarianceViewer from './components/statistics/CovarianceViewer';
import HepDataTable from './components/registry/HepDataTable';
import DecisionAssumptionRegistry from './components/registry/DecisionAssumptionRegistry';
import ReproductionCenter from './components/execution/ReproductionCenter';
import PaperReader from './components/publication/PaperReader';
import SlideDeck from './components/publication/SlideDeck';

export default function App() {
  const [currentView, setCurrentView] = useState('observatory');
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [pendingGPrefix, setPendingGPrefix] = useState(false);

  // Deep linking: read from & sync to URL query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    const nodeParam = params.get('node');
    if (viewParam) {
      setCurrentView(viewParam);
    }
    if (nodeParam) {
      setSelectedNodeId(nodeParam);
    }
  }, []);

  const handleNavigate = (viewId, targetNodeId = null) => {
    setCurrentView(viewId);
    if (targetNodeId) {
      setSelectedNodeId(targetNodeId);
    }
    setIsMobileSidebarOpen(false);
    const params = new URLSearchParams(window.location.search);
    params.set('view', viewId);
    if (targetNodeId) {
      params.set('node', targetNodeId);
    } else {
      params.delete('node');
    }
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    // Scroll to top on navigation on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Global hotkeys listener
  useEffect(() => {
    let gTimeout = null;

    const handleKeyDown = (e) => {
      // Don't trigger when typing in inputs
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        return;
      }

      if (e.key === '?') {
        e.preventDefault();
        setIsShortcutsOpen(prev => !prev);
      } else if (e.key === '/') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      } else if (e.key === 'g' || e.key === 'G') {
        setPendingGPrefix(true);
        clearTimeout(gTimeout);
        gTimeout = setTimeout(() => setPendingGPrefix(false), 1200);
      } else if (pendingGPrefix) {
        setPendingGPrefix(false);
        const k = e.key.toLowerCase();
        if (k === 'o') handleNavigate('observatory');
        else if (k === 'p') handleNavigate('provenance');
        else if (k === 'e') handleNavigate('event-display');
        else if (k === 'c') handleNavigate('cutflow');
        else if (k === 'd') handleNavigate('schema');
        else if (k === 'm') handleNavigate('model-lab');
        else if (k === 'a') handleNavigate('anomaly');
        else if (k === 'l') handleNavigate('likelihood');
        else if (k === 'v') handleNavigate('covariance');
        else if (k === 'h') handleNavigate('hepdata');
        else if (k === 'r') handleNavigate('decisions');
        else if (k === 'x') handleNavigate('reproduction');
        else if (k === 's') handleNavigate('slides');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(gTimeout);
    };
  }, [pendingGPrefix]);

  const navItems = [
    { section: 'OBSERVATORY', items: [
      { id: 'observatory', label: 'Research Observatory', icon: <Layers size={18} /> },
      { id: 'provenance', label: 'Provenance Lineage Graph', icon: <GitCommit size={18} /> }
    ]},
    { section: 'PHYSICS WORKSPACE', items: [
      { id: 'event-display', label: '4ℓ Collision Event Display', icon: <Activity size={18} /> },
      { id: 'cutflow', label: 'Cut Flow & Purity Flow', icon: <BarChart2 size={18} /> },
      { id: 'schema', label: 'Dataset Schema & Quality', icon: <Database size={18} /> }
    ]},
    { section: 'MACHINE LEARNING', items: [
      { id: 'model-lab', label: 'Model Comparison Lab', icon: <Layers size={18} /> },
      { id: 'anomaly', label: 'Anomaly & OOD Hunting', icon: <ShieldCheck size={18} /> }
    ]},
    { section: 'STATISTICAL INFERENCE', items: [
      { id: 'likelihood', label: 'Likelihood & Parameter Scan', icon: <BarChart2 size={18} /> },
      { id: 'covariance', label: 'Covariance & Correlations', icon: <Activity size={18} /> }
    ]},
    { section: 'REGISTRIES & ARTIFACTS', items: [
      { id: 'hepdata', label: 'HEPData Scientific Tables', icon: <Database size={18} /> },
      { id: 'decisions', label: 'Decisions & Assumptions', icon: <CheckCircle2 size={18} /> }
    ]},
    { section: 'EXECUTION & PUBLICATION', items: [
      { id: 'reproduction', label: 'Execution & Reproduction', icon: <Activity size={18} /> },
      { id: 'paper', label: 'Publication Paper', icon: <BookOpen size={18} /> },
      { id: 'slides', label: 'Research Slide Deck', icon: <FileText size={18} /> }
    ]}
  ];

  const renderView = () => {
    switch (currentView) {
      case 'observatory': return <ResearchObservatory onNavigate={handleNavigate} />;
      case 'provenance': return <ProvenanceExplorer initialNodeId={selectedNodeId} onNavigate={handleNavigate} />;
      case 'event-display': return <EventDisplay onNavigate={handleNavigate} />;
      case 'cutflow': return <CutFlowVisualizer onNavigate={handleNavigate} />;
      case 'schema': return <SchemaExplorer onNavigate={handleNavigate} />;
      case 'model-lab': return <ModelLab onNavigate={handleNavigate} />;
      case 'anomaly': return <AnomalyExplorer onNavigate={handleNavigate} />;
      case 'likelihood': return <LikelihoodExplorer onNavigate={handleNavigate} />;
      case 'covariance': return <CovarianceViewer onNavigate={handleNavigate} />;
      case 'hepdata': return <HepDataTable onNavigate={handleNavigate} />;
      case 'decisions': return <DecisionAssumptionRegistry onNavigate={handleNavigate} />;
      case 'reproduction': return <ReproductionCenter onNavigate={handleNavigate} />;
      case 'paper': return <PaperReader onNavigate={handleNavigate} />;
      case 'slides': return <SlideDeck onNavigate={handleNavigate} />;
      default: return <ResearchObservatory onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Backdrop Overlay */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            zIndex: 35
          }}
        />
      )}

      {/* Sidebar Navigation Drawer */}
      <aside className={`sidebar ${isMobileSidebarOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div style={{
          padding: '1.25rem 1.25rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div
            onClick={() => handleNavigate('observatory')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer' }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #28a745, #38bdf8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 12px rgba(40, 167, 69, 0.4)'
            }}>
              <Activity size={18} color="#ffffff" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>HEPForge</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>RESEARCH OS v1.0</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="btn btn-outline sidebar-close-btn"
            style={{ padding: '0.35rem', minHeight: '36px' }}
            aria-label="Close sidebar drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Sections List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.75rem 0.5rem', WebkitOverflowScrolling: 'touch' }}>
          {navItems.map((group, gIdx) => (
            <div key={gIdx} style={{ marginBottom: '1rem' }}>
              <div style={{
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                padding: '0 0.75rem 0.35rem 0.75rem'
              }}>
                {group.section}
              </div>
              {group.items.map((item) => {
                const isActive = currentView === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? '#ffffff' : 'var(--text-secondary)',
                      background: isActive ? 'var(--bg-tertiary)' : 'transparent',
                      borderLeft: `3px solid ${isActive ? 'var(--accent-green)' : 'transparent'}`,
                      transition: 'all 0.15s ease',
                      minHeight: '40px'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.color = 'var(--text-primary)';
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.color = 'var(--text-secondary)';
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    <div style={{ color: isActive ? 'var(--accent-green)' : 'var(--text-muted)' }}>
                      {item.icon}
                    </div>
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer Meta */}
        <div style={{
          padding: '0.85rem 1rem',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem'
        }}>
          <div>CERN CMS Open Data Record 5501</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#4ade80' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80' }} />
            <span>100% Pipeline Verified</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Sticky Header */}
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(prev => !prev)}
              className="btn btn-outline mobile-menu-toggle"
              style={{ padding: '0.4rem', minHeight: '36px' }}
              title="Toggle Menu"
              aria-label="Toggle navigation drawer"
            >
              <Menu size={18} />
            </button>

            {/* Quick Command Trigger */}
            <button
              onClick={() => setIsCommandPaletteOpen(true)}
              className="btn btn-secondary"
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
                gap: '0.5rem',
                padding: '0.35rem 0.65rem',
                minHeight: '36px'
              }}
            >
              <Search size={14} />
              <span className="header-search-text">Search workspaces...</span>
              <kbd className="header-kbd" style={{
                background: 'var(--bg-tertiary)',
                padding: '0.1rem 0.35rem',
                borderRadius: '4px',
                fontSize: '0.65rem',
                border: '1px solid var(--border-subtle)'
              }}>Ctrl+K</kbd>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => setIsShortcutsOpen(true)}
              className="btn btn-outline"
              style={{ padding: '0.4rem', borderRadius: '50%', minHeight: '36px', width: '36px' }}
              title="Keyboard Shortcuts (?)"
            >
              <Keyboard size={15} />
            </button>

            <span className="badge badge-green" style={{ display: 'none', '@media (minWidth: 480px)': { display: 'inline-flex' } }}>
              <CheckCircle2 size={12} />
              <span>13.91 fb⁻¹</span>
            </span>

            <button
              onClick={toggleTheme}
              className="btn btn-outline"
              style={{ padding: '0.4rem', borderRadius: '50%', minHeight: '36px', width: '36px' }}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </header>

        {/* Routed Workspace View Wrapped in Error Boundary */}
        <main className="content-area">
          <ErrorBoundary>
            {renderView()}
          </ErrorBoundary>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav">
        <button
          type="button"
          onClick={() => handleNavigate('observatory')}
          className={`mobile-nav-btn ${currentView === 'observatory' ? 'active' : ''}`}
          aria-label="Navigate to Research Observatory"
        >
          <Layers size={18} />
          <span>Observatory</span>
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('event-display')}
          className={`mobile-nav-btn ${currentView === 'event-display' ? 'active' : ''}`}
          aria-label="Navigate to 4-Lepton Event Display"
        >
          <Activity size={18} />
          <span>4ℓ Events</span>
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('likelihood')}
          className={`mobile-nav-btn ${currentView === 'likelihood' ? 'active' : ''}`}
          aria-label="Navigate to Likelihood Scanner"
        >
          <BarChart2 size={18} />
          <span>Likelihood</span>
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('provenance')}
          className={`mobile-nav-btn ${currentView === 'provenance' ? 'active' : ''}`}
          aria-label="Navigate to Provenance Lineage"
        >
          <GitCommit size={18} />
          <span>Lineage</span>
        </button>

        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(true)}
          className="mobile-nav-btn"
          aria-label="Open Navigation Drawer"
        >
          <Menu size={18} />
          <span>More</span>
        </button>
      </nav>

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={setIsCommandPaletteOpen}
        onSelectView={handleNavigate}
        toggleTheme={toggleTheme}
      />

      {/* Global Shortcuts Modal */}
      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  );
}
