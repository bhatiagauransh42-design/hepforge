import React, { useState, useEffect } from 'react';
import { GitCommit, Search, ArrowRight, Database, Layers, BarChart2, Activity, FileText, CheckCircle2 } from 'lucide-react';
import provData from '../../data/provenance_graph.json';

export default function ProvenanceExplorer({ initialNodeId }) {
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nodeParam = initialNodeId || params.get('node');
    if (nodeParam) {
      const match = provData.nodes.find(n => n.id === nodeParam);
      if (match) {
        setSelectedNode(match);
        return;
      }
    }
    if (!selectedNode) {
      setSelectedNode(provData.nodes.find(n => n.id === 'RES-FINAL-UNBLINDED'));
    }
  }, [initialNodeId]);

  const getNodeColor = (type) => {
    switch (type) {
      case 'dataset': return '#38bdf8';
      case 'config': return '#fb923c';
      case 'model': return '#c084fc';
      case 'analysis': return '#facc15';
      case 'run': return '#94a3b8';
      case 'result': return '#4ade80';
      case 'artifact': return '#f472b6';
      default: return '#94a3b8';
    }
  };

  const filteredNodes = provData.nodes.filter(n => 
    n.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Upstream & Downstream traversal
  const upstreamEdges = provData.edges.filter(e => e.target === selectedNode?.id);
  const downstreamEdges = provData.edges.filter(e => e.source === selectedNode?.id);

  const upstreamNodes = provData.nodes.filter(n => upstreamEdges.some(e => e.source === n.id));
  const downstreamNodes = provData.nodes.filter(n => downstreamEdges.some(e => e.target === n.id));

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-green">PROVENANCE LAYER</span>
            <span className="badge badge-blue">{provData.nodes.length} Nodes & {provData.edges.length} Lineage Edges</span>
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>Scientific Lineage & Provenance Graph</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Every result, model, likelihood, and configuration is strictly mapped and traceable backward to raw CMS Open Data files.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'var(--bg-secondary)',
            padding: '0.4rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)'
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search provenance nodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none',
                width: '200px'
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Graph Node List + Inspector Details */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
        {/* Visual Lineage Timeline List */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <GitCommit size={18} color="var(--accent-green)" />
            <span>Traceable Scientific Objects ({filteredNodes.length})</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '550px', overflowY: 'auto', paddingRight: '0.5rem' }}>
            {filteredNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const color = getNodeColor(node.type);

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1rem',
                    background: isSelected ? 'rgba(40, 167, 69, 0.12)' : 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${isSelected ? 'var(--accent-green)' : 'var(--border-subtle)'}`,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = 'var(--border-medium)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: color,
                      boxShadow: `0 0 8px ${color}`
                    }} />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{node.label}</div>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                        <span className="badge" style={{ fontSize: '0.65rem', background: 'var(--bg-tertiary)', color: color, borderColor: color }}>
                          {node.type.toUpperCase()}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Phase: {node.phase}</span>
                      </div>
                    </div>
                  </div>

                  <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>{node.status}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Node Inspector Panel */}
        <div className="card" style={{ background: 'var(--bg-secondary)' }}>
          {selectedNode ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span className="badge" style={{
                    color: getNodeColor(selectedNode.type),
                    borderColor: getNodeColor(selectedNode.type),
                    background: 'rgba(255, 255, 255, 0.05)'
                  }}>
                    {selectedNode.type.toUpperCase()}
                  </span>
                  <span className="badge badge-green">{selectedNode.status}</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{selectedNode.label}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  ID: {selectedNode.id}
                </div>
              </div>

              {/* Upstream Lineage (Predecessors) */}
              <div>
                <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Direct Upstream Predecessors ({upstreamNodes.length})
                </h4>
                {upstreamNodes.length === 0 ? (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Root Data Source (No Upstream)</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {upstreamNodes.map(up => (
                      <div
                        key={up.id}
                        onClick={() => setSelectedNode(up)}
                        style={{
                          padding: '0.6rem 0.8rem',
                          background: 'var(--bg-tertiary)',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span style={{ fontWeight: 500 }}>{up.label}</span>
                        <ArrowRight size={14} color="var(--text-muted)" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Downstream Lineage (Successors) */}
              <div>
                <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Direct Downstream Successors ({downstreamNodes.length})
                </h4>
                {downstreamNodes.length === 0 ? (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Leaf Publication Output (No Downstream)</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {downstreamNodes.map(dn => (
                      <div
                        key={dn.id}
                        onClick={() => setSelectedNode(dn)}
                        style={{
                          padding: '0.6rem 0.8rem',
                          background: 'var(--bg-tertiary)',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span style={{ fontWeight: 500 }}>{dn.label}</span>
                        <ArrowRight size={14} color="var(--text-muted)" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 1rem' }}>
              Select a node from the lineage list to inspect full scientific provenance.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
