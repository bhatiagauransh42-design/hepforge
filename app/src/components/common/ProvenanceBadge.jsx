import React from 'react';
import { GitCommit, ExternalLink } from 'lucide-react';

export default function ProvenanceBadge({ id, type = 'result', onNavigate }) {
  const getTypeColor = () => {
    switch (type) {
      case 'dataset': return 'var(--accent-blue)';
      case 'model': return 'var(--accent-purple)';
      case 'config': return 'var(--accent-orange)';
      case 'result': return 'var(--accent-green)';
      default: return 'var(--text-muted)';
    }
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (onNavigate) {
      onNavigate('provenance', id);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="badge"
      style={{
        cursor: 'pointer',
        background: 'rgba(255, 255, 255, 0.05)',
        borderColor: getTypeColor(),
        color: getTypeColor(),
        transition: 'all 0.15s ease',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem'
      }}
      title={`Trace provenance for ${id}`}
    >
      <GitCommit size={12} />
      <span>{id}</span>
      <ExternalLink size={10} style={{ opacity: 0.7 }} />
    </button>
  );
}
