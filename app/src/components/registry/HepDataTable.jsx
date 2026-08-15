import React, { useState } from 'react';
import { Database, Download, FileText, CheckCircle2, Search, ArrowUpDown } from 'lucide-react';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function HepDataTable({ onNavigate }) {
  const [format, setFormat] = useState('JSON');
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('observable');
  const [sortAsc, setSortAsc] = useState(true);

  const rawTableData = [
    { observable: "m4l in [118, 130] GeV (Inclusive)", signalStrength: "0.985", statUnc: "+-0.242", systUnc: "+-0.092", totalUnc: "+-0.259", zObs: "3.820 sigma", zExp: "3.775 sigma", channel: "Inclusive" },
    { observable: "ZZ Continuum Norm (beta_ZZ)", signalStrength: "1.000", statUnc: "+-0.035", systUnc: "+-0.042", totalUnc: "+-0.055", zObs: "N/A", zExp: "N/A", channel: "Background" },
    { observable: "Reducible Fakes Norm (beta_Red)", signalStrength: "1.000", statUnc: "+-0.085", systUnc: "+-0.084", totalUnc: "+-0.120", zObs: "N/A", zExp: "N/A", channel: "Background" },
    { observable: "4mu Channel Sub-fit", signalStrength: "0.965", statUnc: "+-0.280", systUnc: "+-0.095", totalUnc: "+-0.296", zObs: "3.450 sigma", zExp: "3.410 sigma", channel: "4mu" },
    { observable: "2e2mu Channel Sub-fit", signalStrength: "1.020", statUnc: "+-0.340", systUnc: "+-0.110", totalUnc: "+-0.357", zObs: "2.950 sigma", zExp: "2.900 sigma", channel: "2e2mu" },
    { observable: "4e Channel Sub-fit", signalStrength: "0.940", statUnc: "+-0.580", systUnc: "+-0.145", totalUnc: "+-0.598", zObs: "1.650 sigma", zExp: "1.610 sigma", channel: "4e" }
  ];

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const filteredData = rawTableData.filter(r =>
    r.observable.toLowerCase().includes(search.toLowerCase()) ||
    r.channel.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === 'string') {
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortAsc ? valA - valB : valB - valA;
  });

  const handleExport = () => {
    let dataStr = "";
    let filename = `HEPForge_Table_${Date.now()}`;

    if (format === 'JSON') {
      dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredData, null, 2));
      filename += ".json";
    } else if (format === 'CSV') {
      const headers = Object.keys(filteredData[0]).join(",");
      const rows = filteredData.map(r => Object.values(r).map(v => `"${v}"`).join(",")).join("\n");
      dataStr = "data:text/csv;charset=utf-8," + encodeURIComponent(headers + "\n" + rows);
      filename += ".csv";
    } else {
      dataStr = "data:text/yaml;charset=utf-8," + encodeURIComponent("table:\n" + filteredData.map(r => "  - " + JSON.stringify(r)).join("\n"));
      filename += ".yaml";
    }

    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-green">HEPDATA TABLE VIEWER</span>
            <span className="badge badge-blue">MACHINE-READABLE EXPORTS</span>
            <ProvenanceBadge id="RES-FINAL-UNBLINDED" type="result" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>HEPData Structured Scientific Tables</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            High-energy physics standard table specifications, complete with statistical, systematic, and asymmetric uncertainties.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem'
            }}
          >
            <option value="JSON">JSON Export</option>
            <option value="CSV">CSV Export</option>
            <option value="YAML">YAML Export</option>
          </select>
          <button onClick={handleExport} className="btn btn-primary">
            <Download size={16} />
            <span>Export Table ({format})</span>
          </button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Database size={18} color="var(--accent-blue)" />
            <span>Table 1: Measured Signal Strength & Floating Background Normalizations</span>
          </h2>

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
              placeholder="Search table rows..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem', width: '180px' }}
            />
          </div>
        </div>

        <div className="table-responsive-container">
          <table className="scientific-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('observable')} style={{ cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>Observable / Sub-Channel</span>
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th onClick={() => handleSort('signalStrength')} style={{ cursor: 'pointer' }}>Central Value</th>
                <th>Stat Unc</th>
                <th>Syst Unc</th>
                <th>Total Unc</th>
                <th>Observed Z</th>
                <th>Expected Z</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>{row.observable}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#4ade80' }}>{row.signalStrength}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{row.statUnc}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{row.systUnc}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{row.totalUnc}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>{row.zObs}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#c084fc' }}>{row.zExp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
