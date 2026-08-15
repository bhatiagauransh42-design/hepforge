import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Search, Filter, BookOpen, AlertCircle, Download } from 'lucide-react';
import registryData from '../../data/assumptions_decisions.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function DecisionAssumptionRegistry({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('decisions');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const { decisions, assumptions } = registryData;

  const filteredDecisions = decisions.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(search.toLowerCase()) || 
                          d.motivation.toLowerCase().includes(search.toLowerCase()) ||
                          d.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredAssumptions = assumptions.filter(a => {
    const matchesSearch = a.statement.toLowerCase().includes(search.toLowerCase()) ||
                          a.category.toLowerCase().includes(search.toLowerCase()) ||
                          a.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportRegistry = () => {
    const dataToExport = activeTab === 'decisions' ? filteredDecisions : filteredAssumptions;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataToExport, null, 2));
    const anchor = document.createElement('a');
    anchor.setAttribute("href", dataStr);
    anchor.setAttribute("download", `HEPForge_${activeTab}_${Date.now()}.json`);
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
            <span className="badge badge-green">AUDITABILITY LAYER</span>
            <span className="badge badge-blue">{decisions.length} Decisions & {assumptions.length} Assumptions</span>
            <ProvenanceBadge id="CFG-PHYS-REC-01" type="config" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Decision Log & Assumption Registry</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Transparent scientific record of architectural choices, rejected paths, and validated foundational physics assumptions.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'var(--bg-secondary)',
            padding: '0.35rem 0.65rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)'
          }}>
            <Search size={14} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search registry..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem', width: '160px' }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              padding: '0.35rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem'
            }}
          >
            <option value="ALL">All Statuses</option>
            <option value="APPROVED">Approved / Validated</option>
            <option value="VALIDATED">Validated</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <div style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '0.2rem', borderRadius: 'var(--radius-sm)' }}>
            <button
              onClick={() => { setActiveTab('decisions'); setStatusFilter('ALL'); }}
              className="btn btn-outline"
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.8rem',
                background: activeTab === 'decisions' ? 'var(--accent-green)' : 'transparent',
                color: activeTab === 'decisions' ? '#fff' : 'var(--text-secondary)'
              }}
            >
              Decisions ({decisions.length})
            </button>
            <button
              onClick={() => { setActiveTab('assumptions'); setStatusFilter('ALL'); }}
              className="btn btn-outline"
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.8rem',
                background: activeTab === 'assumptions' ? 'var(--accent-green)' : 'transparent',
                color: activeTab === 'assumptions' ? '#fff' : 'var(--text-secondary)'
              }}
            >
              Assumptions ({assumptions.length})
            </button>
          </div>

          <button onClick={handleExportRegistry} className="btn btn-secondary">
            <Download size={14} />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Main List */}
      {activeTab === 'decisions' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filteredDecisions.map((d) => (
            <div key={d.id} className="card" style={{ background: 'var(--bg-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ maxWidth: '850px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span className="badge badge-purple" style={{ fontFamily: 'var(--font-mono)' }}>{d.id}</span>
                  <span className={`badge ${d.status === 'APPROVED' ? 'badge-green' : 'badge-orange'}`}>{d.status}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Phase: {d.phase} · {d.date}</span>
                </div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>{d.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{d.motivation}</p>
              </div>

              <span className={`badge ${d.impact === 'Critical' ? 'badge-orange' : 'badge-blue'}`}>
                {d.impact} Impact
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filteredAssumptions.map((a) => (
            <div key={a.id} className="card" style={{ background: 'var(--bg-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ maxWidth: '850px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span className="badge badge-purple" style={{ fontFamily: 'var(--font-mono)' }}>{a.id}</span>
                  <span className={`badge ${a.status === 'VALIDATED' ? 'badge-green' : 'badge-orange'}`}>{a.status}</span>
                  <span className="badge badge-blue">{a.category}</span>
                </div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>{a.statement}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <strong>Validation Evidence:</strong> {a.evidence}
                </p>
              </div>

              <span className="badge badge-green">
                {a.impact} Priority
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
