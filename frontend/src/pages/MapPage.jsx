import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchDashboard } from '../services/api.js';
import { getDisasterMeta, formatNumber } from '../utils/disasterUtils.js';

/* ── Simple SVG India Map ─────────────────────────────────────────────────── */
/* We use a simplified path-based representation.
   Each state is rendered as a circle/dot on approximate lat/long positions
   mapped to a 600×700 SVG viewport. */

const STATE_COORDS = {
  'Andhra Pradesh':   [410, 460], 'Arunachal Pradesh': [580, 210],
  'Assam':            [555, 245], 'Bihar':             [460, 310],
  'Chhattisgarh':     [400, 380], 'Goa':               [305, 460],
  'Gujarat':          [265, 350], 'Haryana':           [335, 255],
  'Himachal Pradesh': [340, 210], 'Jharkhand':         [460, 350],
  'Karnataka':        [330, 470], 'Kerala':            [335, 530],
  'Madhya Pradesh':   [355, 350], 'Maharashtra':       [330, 410],
  'Manipur':          [575, 290], 'Meghalaya':         [545, 270],
  'Mizoram':          [570, 310], 'Nagaland':          [585, 265],
  'Odisha':           [455, 400], 'Punjab':            [305, 235],
  'Rajasthan':        [290, 300], 'Sikkim':            [510, 255],
  'Tamil Nadu':       [370, 520], 'Telangana':         [390, 430],
  'Tripura':          [555, 300], 'Uttar Pradesh':     [400, 290],
  'Uttarakhand':      [360, 245], 'West Bengal':       [490, 330],
  'Jammu and Kashmir':[320, 175], 'Delhi':             [345, 265],
};

const INDIA_OUTLINE = `M 295 160 L 330 155 L 360 160 L 385 165 L 420 170 L 450 175
  L 480 185 L 510 195 L 540 205 L 570 215 L 590 230 L 595 250
  L 585 270 L 575 290 L 565 305 L 555 320 L 545 335 L 530 345
  L 510 340 L 495 350 L 480 365 L 465 380 L 455 400 L 465 420
  L 470 440 L 455 455 L 435 465 L 415 475 L 395 490 L 375 510
  L 355 525 L 340 540 L 325 555 L 315 545 L 305 530 L 295 515
  L 285 500 L 275 485 L 265 470 L 255 455 L 245 440 L 250 420
  L 255 400 L 265 385 L 275 370 L 285 355 L 290 335 L 285 315
  L 275 300 L 265 285 L 260 270 L 255 255 L 260 240 L 270 225
  L 280 210 L 290 195 L 295 180 Z`;

function getColor(count, maxCount) {
  if (!count) return 'rgba(99,179,237,0.08)';
  const ratio = count / maxCount;
  if (ratio > 0.8) return '#ef4444';
  if (ratio > 0.6) return '#f97316';
  if (ratio > 0.4) return '#eab308';
  if (ratio > 0.2) return '#3b82f6';
  return '#22c55e';
}

export default function MapPage() {
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [hovered, setHovered]   = useState(null);
  const [tooltip, setTooltip]   = useState({ x: 0, y: 0 });
  const [selectedState, setSelectedState] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard()
      .then(setDashData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-overlay"><div className="spinner" /><p>Loading map data...</p></div>;
  if (!dashData) return <div className="loading-overlay"><p>No data available</p></div>;

  const stateMap = {};
  dashData.stateMap.forEach(s => { stateMap[s.state] = s; });
  const maxCount = Math.max(...dashData.stateMap.map(s => s.total));

  const info = hovered ? stateMap[hovered] : null;
  const selInfo = selectedState ? stateMap[selectedState] : null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>🗺️ India <span className="gradient-text">Disaster Map</span></h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem', fontSize: '0.9rem' }}>
            Hover over state markers to see disaster data
          </p>
        </div>
      </div>

      <div className="page-body">
        {/* Legend */}
        <div className="card" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>DISASTER INTENSITY:</span>
          {[
            { color: '#22c55e', label: 'Low (1-20%)' },
            { color: '#3b82f6', label: 'Moderate (20-40%)' },
            { color: '#eab308', label: 'High (40-60%)' },
            { color: '#f97316', label: 'Very High (60-80%)' },
            { color: '#ef4444', label: 'Critical (80%+)' },
          ].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: l.color }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{l.label}</span>
            </div>
          ))}
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* SVG Map */}
          <div className="chart-container" style={{ position: 'relative', padding: '1rem' }}>
            <div className="chart-title">🗺️ Interactive India Map (Click state for analysis)</div>
            <svg
              viewBox="220 140 420 450"
              style={{ width: '100%', maxHeight: '520px', display: 'block' }}
              onMouseLeave={() => setHovered(null)}
            >
              {/* India outline */}
              <path d={INDIA_OUTLINE} fill="rgba(59,130,246,0.04)" stroke="rgba(99,179,237,0.2)" strokeWidth="1" />

              {/* State dots */}
              {Object.entries(STATE_COORDS).map(([state, [x, y]]) => {
                const sd = stateMap[state];
                const count = sd?.total || 0;
                const color = getColor(count, maxCount);
                const isHovered  = hovered === state;
                const isSelected = selectedState === state;
                const r = isSelected ? 14 : isHovered ? 12 : 9;

                return (
                  <g key={state}
                    onMouseEnter={(e) => { setHovered(state); setTooltip({ x: e.clientX, y: e.clientY }); }}
                    onMouseMove={(e)  => setTooltip({ x: e.clientX, y: e.clientY })}
                    onClick={() => {
                      setSelectedState(state);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    {(isHovered || isSelected) && (
                      <circle cx={x} cy={y} r={r + 8} fill={color} opacity={0.15} />
                    )}
                    <circle cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth={isSelected ? 2 : 1}
                      style={{ transition: 'all 0.2s', filter: isHovered ? `drop-shadow(0 0 6px ${color})` : 'none' }}
                    />
                    {(isHovered || isSelected) && (
                      <text x={x} y={y - r - 4} textAnchor="middle"
                        fill="#f1f5f9" fontSize="9" fontWeight="600">
                        {state.split(' ')[0]}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Tooltip */}
            {hovered && info && (
              <div style={{
                position: 'fixed', left: tooltip.x + 12, top: tooltip.y - 10,
                background: 'rgba(5,13,26,0.97)', border: '1px solid rgba(99,179,237,0.4)',
                borderRadius: '10px', padding: '0.75rem 1rem', zIndex: 999,
                fontSize: '0.8rem', minWidth: '180px', pointerEvents: 'none',
                boxShadow: '0 8px 32px rgba(0,0,0,0.6)'
              }}>
                <div style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#3b82f6', fontSize: '0.9rem' }}>{hovered}</div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <div>⚡ Total: <strong style={{ color: '#f1f5f9' }}>{info.total}</strong></div>
                  <div>💀 Deaths: <strong style={{ color: '#f87171' }}>{formatNumber(info.deaths)}</strong></div>
                  <div>👥 Affected: <strong style={{ color: '#fb923c' }}>{formatNumber(info.affected)}</strong></div>
                  <div>🔥 Most Common: <strong style={{ color: '#fbbf24' }}>{info.mostCommon}</strong></div>
                </div>
              </div>
            )}
          </div>

          {/* Right panel: state info or instruction */}
          <div>
            {selInfo ? (
              <div className="card fade-up">
                <h3 style={{ marginBottom: '1rem', color: 'var(--accent-blue)' }}>
                  📍 {selectedState}
                </h3>
                <div className="stat-grid" style={{ marginBottom: '1rem' }}>
                  {[
                    { label: 'Disasters', value: selInfo.total, color: '#3b82f6' },
                    { label: 'Deaths',    value: formatNumber(selInfo.deaths), color: '#ef4444' },
                    { label: 'Affected',  value: formatNumber(selInfo.affected), color: '#f97316' },
                  ].map((s, i) => (
                    <div key={i} className="stat-card" style={{ '--accent-color': s.color }}>
                      <div className="stat-value" style={{ color: s.color, fontSize: '1.6rem' }}>{s.value}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="alert-banner alert-warning" style={{ marginBottom: '1rem' }}>
                  <span>{getDisasterMeta(selInfo.mostCommon).icon}</span>
                  <span>Most Common: <strong>{selInfo.mostCommon}</strong></span>
                </div>

                {/* Disaster type breakdown */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                  {Object.entries(selInfo.types)
                    .sort((a, b) => b[1] - a[1])
                    .map(([type, count]) => {
                      const m = getDisasterMeta(type);
                      const pct = Math.round((count / selInfo.total) * 100);
                      return (
                        <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                          <span>{m.icon}</span>
                          <span style={{ width: '90px', color: 'var(--text-secondary)' }}>{type}</span>
                          <div style={{ flex: 1, height: '6px', background: 'rgba(0,0,0,0.3)', borderRadius: '3px' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: m.color, borderRadius: '3px', transition: 'width 0.8s ease' }} />
                          </div>
                          <span style={{ color: m.color, fontWeight: 600, width: '35px', textAlign: 'right' }}>{pct}%</span>
                        </div>
                      );
                    })}
                </div>

                <button
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => navigate(`/analyze?state=${encodeURIComponent(selectedState)}`)}
                >
                  🔍 Full Analysis
                </button>
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
                <h3 style={{ marginBottom: '0.5rem' }}>Click on a State</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Click any dot on the map to view detailed disaster statistics for that state.
                </p>
              </div>
            )}

            {/* All states ranking */}
            <div className="chart-container" style={{ marginTop: '1rem' }}>
              <div className="chart-title">🏆 State Disaster Ranking</div>
              <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                {dashData.stateMap
                  .sort((a, b) => b.total - a.total)
                  .map((s, i) => (
                    <div key={s.state}
                      onClick={() => setSelectedState(s.state)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.75rem',
                        padding: '0.5rem 0.25rem', cursor: 'pointer',
                        borderBottom: '1px solid rgba(99,179,237,0.06)',
                        background: selectedState === s.state ? 'rgba(59,130,246,0.08)' : 'transparent',
                        borderRadius: '4px', transition: 'all 0.2s'
                      }}
                    >
                      <span style={{ color: 'var(--text-muted)', width: '24px', fontSize: '0.8rem' }}>{i + 1}</span>
                      <span style={{ color: getColor(s.total, maxCount), fontSize: '1rem' }}>●</span>
                      <span style={{ flex: 1, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{s.state}</span>
                      <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{s.total}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
