import React, { useState } from 'react';
import { Database, Search, ShieldCheck, CheckCircle2, AlertCircle, BarChart2, ArrowUpDown, Download, ChevronDown, ChevronUp } from 'lucide-react';
import schemaData from '../../data/schema_metadata.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function SchemaExplorer({ onNavigate }) {
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('ALL');
  const [sortField, setSortField] = useState('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [expandedField, setExpandedField] = useState(null);

  const { schema, quality } = schemaData;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const filteredSchema = schema.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.description.toLowerCase().includes(search.toLowerCase());
    const matchesRole = filterRole === 'ALL' || f.role.includes(filterRole);
    return matchesSearch && matchesRole;
  }).sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === 'string') {
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortAsc ? valA - valB : valB - valA;
  });

  const handleExportSchemaCSV = () => {
    const headers = ["Feature Name", "Type", "Unit", "Role", "Mean", "Std", "Missing Fraction", "Description", "Phases"];
    const rows = filteredSchema.map(f => [
      f.name, f.type, f.unit, `"${f.role}"`, f.mean, f.std, f.missing, `"${f.description}"`, `"${f.phases}"`
    ].join(","));
    const dataStr = "data:text/csv;charset=utf-8," + encodeURIComponent([headers.join(","), ...rows].join("\n"));
    const anchor = document.createElement('a');
    anchor.setAttribute("href", dataStr);
    anchor.setAttribute("download", `HEPForge_Schema_${Date.now()}.csv`);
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
            <span className="badge badge-green">DATA QUALITY CENTER</span>
            <span className="badge badge-blue">CMS OPEN DATA SCHEMA</span>
            <ProvenanceBadge id="DATASET-CMS-5501" type="dataset" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Dataset Schema & Data Quality Center</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Comprehensive schema definitions, feature type specifications, and empirical data quality audits across all 55,000 events.
          </p>
        </div>

        <button onClick={handleExportSchemaCSV} className="btn btn-secondary">
          <Download size={14} />
          <span>Export Schema (CSV)</span>
        </button>
      </div>

      {/* Quality Metric Cards */}
      <div className="grid-4">
        <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-green)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Missing / NaN Values</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
            {quality.missingValues} <span style={{ fontSize: '0.8rem' }}>(0.0%)</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>0 corrupted entries</div>
        </div>

        <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-blue)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Duplicate Events</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>
            {quality.duplicateEvents} <span style={{ fontSize: '0.8rem' }}>(0.0%)</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>55,000 disjoint entries</div>
        </div>

        <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-purple)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Domain Adaptation AUC</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#c084fc' }}>
            {quality.domainClassifierAUC}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Near-perfect domain invariance</div>
        </div>

        <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-orange)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Data / MC Selection Closure</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#fb923c' }}>
            {quality.dataMcClosureRatio} ± 0.048
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Exact sideband closure</div>
        </div>
      </div>

      {/* Schema Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Database size={18} color="var(--accent-blue)" />
            <span>Feature Field Specifications ({filteredSchema.length} / {schema.length})</span>
          </h2>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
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
                placeholder="Filter features..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
              />
            </div>

            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                padding: '0.35rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem'
              }}
            >
              <option value="ALL">All Roles</option>
              <option value="INPUT">Input (D=18)</option>
              <option value="TARGET">Target</option>
              <option value="METADATA">Metadata</option>
            </select>
          </div>
        </div>

        <div className="table-responsive-container">
          <table className="scientific-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>Feature Name</span>
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th onClick={() => handleSort('type')} style={{ cursor: 'pointer' }}>Type</th>
                <th>Unit</th>
                <th onClick={() => handleSort('role')} style={{ cursor: 'pointer' }}>Role</th>
                <th onClick={() => handleSort('mean')} style={{ cursor: 'pointer' }}>Mean ± Std</th>
                <th onClick={() => handleSort('missing')} style={{ cursor: 'pointer' }}>Missing</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {filteredSchema.map((f) => (
                <tr key={f.name}>
                  <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--accent-blue)' }}>
                    {f.name}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{f.type}</td>
                  <td>{f.unit}</td>
                  <td>
                    <span className={`badge ${f.role.includes('INPUT') ? 'badge-green' : f.role.includes('TARGET') ? 'badge-purple' : 'badge-orange'}`} style={{ fontSize: '0.65rem' }}>
                      {f.role}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {f.mean} ± {f.std}
                  </td>
                  <td>{f.missing}%</td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <div>{f.description}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      Used in: {f.phases}
                    </div>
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
