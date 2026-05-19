import React, { useEffect, useState } from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Cell, Legend
} from 'recharts';
import { fetchStates, fetchComparison } from '../services/api.js';
import { getDisasterMeta, formatNumber } from '../utils/disasterUtils.js';
import toast from 'react-hot-toast';

const COLORS = ['#3b82f6','#a855f7','#f97316','#ef4444','#eab308','#22c55e'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'rgba(15,25,50,0.95)', border:'1px solid rgba(99,179,237,0.3)', borderRadius:'8px', padding:'0.75rem 1rem', fontSize:'0.8rem' }}>
      <div style={{ fontWeight:700, color:'#f1f5f9', marginBottom:'0.4rem' }}>{label}</div>
      {payload.map((p,i)=>(
        <div key={i} style={{ color: p.color }}>{p.name}: <strong>{typeof p.value==='number'?p.value.toLocaleString():p.value}</strong></div>
      ))}
    </div>
  );
};

export default function Compare() {
  const [states, setStates] = useState([]);
  const [selected, setSelected] = useState(['', '']);
  const [compData, setCompData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStates().then(d => setStates(d.states)).catch(console.error);
  }, []);

  const addSlot = () => {
    if (selected.length >= 5) { toast.error('Max 5 states at once'); return; }
    setSelected([...selected, '']);
  };

  const removeSlot = (i) => {
    if (selected.length <= 2) { toast.error('Min 2 states required'); return; }
    setSelected(selected.filter((_, idx) => idx !== i));
  };

  const handleCompare = async () => {
    const valid = selected.filter(Boolean);
    if (valid.length < 2) { toast.error('Select at least 2 states'); return; }
    setLoading(true);
    try {
      const d = await fetchComparison(valid);
      setCompData(d.comparison);
    } catch {
      toast.error('Comparison failed. Check backend.');
    } finally {
      setLoading(false);
    }
  };

  // Prepare radar data from all disaster types
  const radarData = compData ? (() => {
    const allTypes = [...new Set(compData.flatMap(s => Object.keys(s.disasterCounts)))];
    return allTypes.map(type => {
      const point = { type };
      compData.forEach(s => { point[s.state] = s.disasterCounts[type] || 0; });
      return point;
    });
  })() : [];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>⚖️ State <span className="gradient-text">Comparison</span></h1>
          <p style={{ color:'var(--text-muted)', marginTop:'0.25rem', fontSize:'0.9rem' }}>Compare disaster profiles of multiple states side-by-side</p>
        </div>
      </div>
      <div className="page-body">
        {/* State selectors */}
        <div className="card" style={{ marginBottom:'1.5rem' }}>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', marginBottom:'1rem' }}>
            {selected.map((val, i) => (
              <div key={i} style={{ flex:'1 1 180px', minWidth:'160px', position:'relative' }}>
                <label style={{ display:'block', fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:'0.4rem' }}>
                  State {i + 1}
                </label>
                <select
                  className="select-input"
                  value={val}
                  onChange={e => {
                    const n = [...selected]; n[i] = e.target.value; setSelected(n);
                  }}
                >
                  <option value="">-- Select --</option>
                  {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {selected.length > 2 && (
                  <button onClick={() => removeSlot(i)} style={{
                    position:'absolute', top:0, right:0, background:'rgba(239,68,68,0.2)',
                    border:'none', color:'#ef4444', borderRadius:'4px', cursor:'pointer', padding:'0.1rem 0.4rem', fontSize:'0.75rem'
                  }}>✕</button>
                )}
              </div>
            ))}
            <button className="btn btn-outline" onClick={addSlot} style={{ alignSelf:'flex-end', height:'48px' }}>+ Add State</button>
          </div>
          <button className="btn btn-primary" onClick={handleCompare} disabled={loading} style={{ minWidth:'160px' }}>
            {loading ? '⏳ Comparing...' : '⚖️ Compare Now'}
          </button>
        </div>

        {loading && <div className="loading-overlay"><div className="spinner" /><p>Fetching comparison data...</p></div>}

        {compData && (
          <>
            {/* State summary cards */}
            <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', marginBottom:'1.5rem' }}>
              {compData.map((s, i) => {
                const m = getDisasterMeta(s.mostCommon);
                return (
                  <div key={s.state} className="card fade-up" style={{ flex:'1 1 200px', borderTop:`3px solid ${COLORS[i]}` }}>
                    <div style={{ fontWeight:700, fontSize:'1rem', marginBottom:'0.75rem', color: COLORS[i] }}>{s.state}</div>
                    <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem', fontSize:'0.85rem', color:'var(--text-secondary)' }}>
                      <div>⚡ Disasters: <strong style={{ color:'var(--text-primary)' }}>{s.totalDisasters}</strong></div>
                      <div>💀 Deaths: <strong style={{ color:'#f87171' }}>{formatNumber(s.totalDeaths)}</strong></div>
                      <div>👥 Affected: <strong style={{ color:'#fb923c' }}>{formatNumber(s.totalAffected)}</strong></div>
                      <div>{m.icon} Most Common: <strong style={{ color: m.color }}>{s.mostCommon}</strong></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Grouped bar chart */}
            <div className="chart-container" style={{ marginBottom:'1.5rem' }}>
              <div className="chart-title">📊 Disaster Count Comparison</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={compData.map(s => ({ name: s.state, ...s.disasterCounts }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.08)" />
                  <XAxis dataKey="name" tick={{ fill:'#64748b', fontSize:11 }} />
                  <YAxis tick={{ fill:'#64748b', fontSize:11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  {[...new Set(compData.flatMap(s => Object.keys(s.disasterCounts)))].map((type, i) => (
                    <Bar key={type} dataKey={type} name={type} fill={COLORS[i % COLORS.length]} radius={[4,4,0,0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Radar chart */}
            <div className="chart-container">
              <div className="chart-title">🕸️ Disaster Type Radar Comparison</div>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(99,179,237,0.15)" />
                  <PolarAngleAxis dataKey="type" tick={{ fill:'#94a3b8', fontSize:11 }} />
                  <PolarRadiusAxis tick={{ fill:'#64748b', fontSize:10 }} />
                  {compData.map((s, i) => (
                    <Radar key={s.state} name={s.state} dataKey={s.state}
                      stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={0.15} strokeWidth={2} />
                  ))}
                  <Legend />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
