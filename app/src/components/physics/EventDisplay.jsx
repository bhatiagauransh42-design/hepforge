import React, { useState, useEffect, useRef } from 'react';
import { Activity, Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Eye, ShieldCheck, Zap, Filter, ZoomIn, ZoomOut } from 'lucide-react';
import collisionEvents from '../../data/collision_events.json';
import ProvenanceBadge from '../common/ProvenanceBadge';

export default function EventDisplay({ onNavigate }) {
  const [selectedEventIndex, setSelectedEventIndex] = useState(0);
  const [viewMode, setViewMode] = useState('transverse'); // 'transverse' or 'longitudinal'
  const [isPlaying, setIsPlaying] = useState(false);
  const [channelFilter, setChannelFilter] = useState('ALL');
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [zoomScale, setZoomScale] = useState(1.0);
  const canvasRef = useRef(null);

  // Filter events based on channel and region
  const filteredEvents = collisionEvents.filter(e => {
    const matchesChannel = channelFilter === 'ALL' || e.channel === channelFilter;
    const matchesRegion = regionFilter === 'ALL' || (regionFilter === 'SIG' ? e.isSignalRegion : !e.isSignalRegion);
    return matchesChannel && matchesRegion;
  });

  const currentEvent = filteredEvents[selectedEventIndex] || filteredEvents[0] || collisionEvents[0];

  // Auto-play loop
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setSelectedEventIndex(prev => (prev < filteredEvents.length - 1 ? prev + 1 : 0));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, filteredEvents.length]);

  // Canvas drawing effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !currentEvent) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.clearRect(0, 0, width, height);

    if (viewMode === 'transverse') {
      // -------------------------------------------------------------
      // Transverse View (r-phi plane)
      // -------------------------------------------------------------
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(zoomScale, zoomScale);
      ctx.translate(-centerX, -centerY);

      // Background Grid / Detector Rings
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;

      // Inner Tracker
      ctx.beginPath();
      ctx.arc(centerX, centerY, 60, 0, 2 * Math.PI);
      ctx.stroke();

      // ECAL Barrel
      ctx.beginPath();
      ctx.arc(centerX, centerY, 120, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.stroke();

      // HCAL Barrel
      ctx.beginPath();
      ctx.arc(centerX, centerY, 180, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.2)';
      ctx.stroke();

      // Muon Chambers
      ctx.beginPath();
      ctx.arc(centerX, centerY, 240, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(40, 167, 69, 0.25)';
      ctx.stroke();

      // Labels
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.font = '10px JetBrains Mono';
      ctx.fillText('Tracker (r=60cm)', centerX + 5, centerY - 65);
      ctx.fillText('ECAL (r=120cm)', centerX + 5, centerY - 125);
      ctx.fillText('HCAL (r=180cm)', centerX + 5, centerY - 185);
      ctx.fillText('Muon Chambers (r=240cm)', centerX + 5, centerY - 245);

      // Beam Spot
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 4, 0, 2 * Math.PI);
      ctx.fill();

      // Draw Lepton Tracks
      currentEvent.leptons.forEach((lep) => {
        const phi = lep.phi;
        const pt = lep.pt;
        const isMuon = lep.flavor.includes('mu');
        const trackLength = Math.min(235, 75 + pt * 2.8);
        const endX = centerX + trackLength * Math.cos(phi);
        const endY = centerY - trackLength * Math.sin(phi); // Canvas Y inverted

        ctx.strokeStyle = isMuon ? '#4ade80' : '#38bdf8';
        ctx.lineWidth = 2.5;

        // Curved track for charged particle in magnetic field
        const curvature = (lep.charge * 25) / (pt + 10);
        const midX = centerX + (trackLength / 2) * Math.cos(phi) - curvature * Math.sin(phi);
        const midY = centerY - (trackLength / 2) * Math.sin(phi) - curvature * Math.cos(phi);

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.quadraticCurveTo(midX, midY, endX, endY);
        ctx.stroke();

        // Lepton Hit Marker at Endpoint
        ctx.fillStyle = isMuon ? '#4ade80' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(endX, endY, 5.5, 0, 2 * Math.PI);
        ctx.fill();

        // Lepton Label
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px JetBrains Mono';
        ctx.fillText(`${lep.flavor} (pT=${lep.pt} GeV)`, endX + 8, endY + 4);
      });

      ctx.restore();
    } else {
      // -------------------------------------------------------------
      // Longitudinal View (eta-phi plane)
      // -------------------------------------------------------------
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;

      const margin = 40;
      const plotW = width - 2 * margin;
      const plotH = height - 2 * margin;

      ctx.strokeRect(margin, margin, plotW, plotH);

      // Center Lines (eta=0, phi=0)
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(margin + plotW / 2, margin);
      ctx.lineTo(margin + plotW / 2, margin + plotH);
      ctx.moveTo(margin, margin + plotH / 2);
      ctx.lineTo(margin + plotW, margin + plotH / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = '10px JetBrains Mono';
      ctx.fillText('η = -2.5', margin, margin + plotH + 15);
      ctx.fillText('η = 0', margin + plotW / 2 - 10, margin + plotH + 15);
      ctx.fillText('η = +2.5', margin + plotW - 25, margin + plotH + 15);

      ctx.fillText('φ = +π', margin - 30, margin + 10);
      ctx.fillText('φ = 0', margin - 25, margin + plotH / 2 + 4);
      ctx.fillText('φ = -π', margin - 30, margin + plotH);

      // Plot Leptons on Eta-Phi Grid
      currentEvent.leptons.forEach((lep) => {
        const isMuon = lep.flavor.includes('mu');
        const xPos = margin + ((lep.eta + 2.5) / 5.0) * plotW;
        const yPos = margin + ((Math.PI - lep.phi) / (2 * Math.PI)) * plotH;

        ctx.fillStyle = isMuon ? '#4ade80' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(xPos, yPos, Math.max(5, lep.pt * 0.2), 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px JetBrains Mono';
        ctx.fillText(`${lep.flavor} (pT=${lep.pt})`, xPos + 10, yPos - 5);
      });
      ctx.restore();
    }
  }, [selectedEventIndex, viewMode, currentEvent, zoomScale]);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Controls */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-green">PHYSICS EVENT DISPLAY</span>
            <span className="badge badge-blue">REAL COLLISION RECONSTRUCTION</span>
            <ProvenanceBadge id="CFG-PHYS-REC-01" type="config" onNavigate={onNavigate} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>
            Event: {currentEvent.id} ({currentEvent.channel.toUpperCase()})
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            CMS Run {currentEvent.run} · LumiBlock {currentEvent.lumiBlock} · Event #{currentEvent.eventNumber} · {currentEvent.isSignalRegion ? '🎯 In Signal Region [118, 130] GeV' : 'Sideband Control Region'}
          </p>
        </div>

        {/* Navigation & Filter Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Channel Selector */}
          <select
            value={channelFilter}
            onChange={(e) => {
              setChannelFilter(e.target.value);
              setSelectedEventIndex(0);
            }}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              padding: '0.35rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem'
            }}
          >
            <option value="ALL">All Channels</option>
            <option value="4mu">4μ Channel</option>
            <option value="2e2mu">2e2μ Channel</option>
            <option value="4e">4e Channel</option>
          </select>

          {/* Region Selector */}
          <select
            value={regionFilter}
            onChange={(e) => {
              setRegionFilter(e.target.value);
              setSelectedEventIndex(0);
            }}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              padding: '0.35rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem'
            }}
          >
            <option value="ALL">All Regions</option>
            <option value="SIG">Signal Region [118, 130] GeV</option>
            <option value="SIDE">Sidebands</option>
          </select>

          {/* View Mode Toggle */}
          <div style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '0.2rem', borderRadius: 'var(--radius-sm)' }}>
            <button
              onClick={() => setViewMode('transverse')}
              className="btn btn-outline"
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: '0.75rem',
                background: viewMode === 'transverse' ? 'var(--accent-green)' : 'transparent',
                color: viewMode === 'transverse' ? '#fff' : 'var(--text-secondary)'
              }}
            >
              Transverse (r-φ)
            </button>
            <button
              onClick={() => setViewMode('longitudinal')}
              className="btn btn-outline"
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: '0.75rem',
                background: viewMode === 'longitudinal' ? 'var(--accent-green)' : 'transparent',
                color: viewMode === 'longitudinal' ? '#fff' : 'var(--text-secondary)'
              }}
            >
              Longitudinal (η-φ)
            </button>
          </div>

          {/* Auto Play / Pause */}
          <button
            onClick={() => setIsPlaying(prev => !prev)}
            className={`btn ${isPlaying ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
            title={isPlaying ? 'Pause auto-cycling' : 'Auto-cycle events'}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          {/* Prev / Next Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button
              onClick={() => setSelectedEventIndex(prev => (prev > 0 ? prev - 1 : filteredEvents.length - 1))}
              className="btn btn-secondary"
              style={{ padding: '0.35rem 0.55rem' }}
            >
              <ChevronLeft size={16} />
            </button>
            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
              {selectedEventIndex + 1} / {filteredEvents.length}
            </span>
            <button
              onClick={() => setSelectedEventIndex(prev => (prev < filteredEvents.length - 1 ? prev + 1 : 0))}
              className="btn btn-secondary"
              style={{ padding: '0.35rem 0.55rem' }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Canvas Display + Physics Kinematics Summary */}
      <div className="grid-responsive-2-1">
        {/* Interactive Detector Canvas */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#070a10', position: 'relative' }}>
          <canvas
            ref={canvasRef}
            width={540}
            height={500}
            style={{ width: '100%', maxWidth: '540px', height: 'auto', borderRadius: 'var(--radius-sm)' }}
          />

          {/* Zoom controls */}
          <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', display: 'flex', gap: '0.4rem' }}>
            <button
              onClick={() => setZoomScale(prev => Math.min(2.0, prev + 0.15))}
              className="btn btn-secondary"
              style={{ padding: '0.3rem 0.5rem' }}
              title="Zoom in"
            >
              <ZoomIn size={14} />
            </button>
            <button
              onClick={() => setZoomScale(prev => Math.max(0.7, prev - 0.15))}
              className="btn btn-secondary"
              style={{ padding: '0.3rem 0.5rem' }}
              title="Zoom out"
            >
              <ZoomOut size={14} />
            </button>
            <button
              onClick={() => setZoomScale(1.0)}
              className="btn btn-secondary"
              style={{ padding: '0.3rem 0.5rem' }}
              title="Reset Zoom"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem', fontSize: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: '12px', height: '3px', background: '#4ade80' }} />
              <span>Muon Track (μ±)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: '12px', height: '3px', background: '#38bdf8' }} />
              <span>Electron Track (e±)</span>
            </div>
          </div>
        </div>

        {/* Physics Kinematics & Reconstructed Masses Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Invariant Mass Cards */}
          <div className="grid-3">
            <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-green)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>4ℓ Invariant Mass</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
                {currentEvent.m4l} <span style={{ fontSize: '0.8rem' }}>GeV</span>
              </div>
            </div>
            <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-blue)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Z₁ Mass (OSSF)</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>
                {currentEvent.mZ1} <span style={{ fontSize: '0.8rem' }}>GeV</span>
              </div>
            </div>
            <div className="card" style={{ background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-purple)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Z₂ Mass (OSSF)</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#c084fc' }}>
                {currentEvent.mZ2} <span style={{ fontSize: '0.8rem' }}>GeV</span>
              </div>
            </div>
          </div>

          {/* Reconstructed Leptons Table */}
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Reconstructed Lepton Four-Vectors</h3>
            <div className="table-responsive-container">
              <table className="scientific-table" style={{ fontSize: '0.8rem' }}>
                <thead>
                  <tr>
                    <th>Lepton</th>
                    <th>pT (GeV)</th>
                    <th>η</th>
                    <th>φ (rad)</th>
                    <th>I_rel</th>
                    <th>SIP_3D</th>
                  </tr>
                </thead>
                <tbody>
                  {currentEvent.leptons.map((lep) => (
                    <tr key={lep.id}>
                      <td style={{ fontWeight: 600, color: lep.flavor.includes('mu') ? '#4ade80' : '#38bdf8' }}>
                        {lep.flavor}
                      </td>
                      <td>{lep.pt}</td>
                      <td>{lep.eta}</td>
                      <td>{lep.phi}</td>
                      <td>{lep.iso}</td>
                      <td>{lep.sip} σ</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5D Angular Decay Tensors */}
          <div className="card" style={{ background: 'var(--bg-secondary)' }}>
            <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>5D Collins-Soper Angular Decay Tensors</h3>
            <div className="grid-3" style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
              <div>cos θ*: <strong>{currentEvent.angles.cosThetaStar}</strong></div>
              <div>Φ angle: <strong>{currentEvent.angles.phi}</strong></div>
              <div>cos θ₁: <strong>{currentEvent.angles.cosTheta1}</strong></div>
              <div>cos θ₂: <strong>{currentEvent.angles.cosTheta2}</strong></div>
              <div>Φ₁ angle: <strong>{currentEvent.angles.phi1}</strong></div>
              <div>ML Score: <strong style={{ color: '#4ade80' }}>{currentEvent.s_ML}</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
