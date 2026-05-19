import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line, Legend
} from 'recharts';
import { MdSearch, MdDownload, MdWarning } from 'react-icons/md';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { fetchStates, fetchStateData } from '../services/api.js';
import { getDisasterMeta, getSafetyTips, formatNumber } from '../utils/disasterUtils.js';

const COLORS = ['#3b82f6','#a855f7','#f97316','#ef4444','#eab308','#22c55e','#06b6d4','#64748b'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(15,25,50,0.95)', border: '1px solid rgba(99,179,237,0.3)',
      borderRadius: '8px', padding: '0.75rem 1rem', fontSize: '0.8rem'
    }}>
      <div style={{ fontWeight: 700, marginBottom: '0.4rem', color: '#f1f5f9' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }}>
          {p.name}: <strong>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</strong>
        </div>
      ))}
    </div>
  );
};

export default function Analyze() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState(searchParams.get('state') || '');
  const [stateData, setStateData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  useEffect(() => {
    fetchStates().then(d => setStates(d.states)).catch(console.error);
  }, []);

  // Auto-analyze if state param in URL
  useEffect(() => {
    const s = searchParams.get('state');
    if (s) { setSelectedState(s); handleAnalyze(s); }
  }, []);

  const handleAnalyze = useCallback(async (stateName) => {
    const name = stateName || selectedState;
    if (!name) { toast.error('Please select a state'); return; }
    setLoading(true);
    try {
      const d = await fetchStateData(name);
      setStateData(d);
      setAnalyzed(true);
      setSearchParams({ state: name });
    } catch {
      toast.error('Failed to fetch state data. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  }, [selectedState]);

  const downloadPDF = async () => {
    const el = document.getElementById('analysis-report');
    if (!el) return;
    toast.loading('Generating PDF...');
    try {
      const canvas = await html2canvas(el, { scale: 1.5, backgroundColor: '#050d1a' });
      const pdf = new jsPDF('p', 'mm', 'a4');
      const w = pdf.internal.pageSize.getWidth();
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, w, h);
      pdf.save(`${selectedState}_DisasterReport.pdf`);
      toast.dismiss();
      toast.success('PDF downloaded!');
    } catch {
      toast.dismiss();
      toast.error('PDF generation failed');
    }
  };

  const pieData = stateData
    ? Object.entries(stateData.disasterDistribution).map(([name, d]) => ({
        name, value: d.count, pct: d.percentage
      }))
    : [];

  const barData = stateData
    ? Object.entries(stateData.disasterDistribution).map(([name, d]) => ({
        name, count: d.count, percentage: d.percentage
      }))
    : [];

  const tips = stateData ? getSafetyTips(stateData.mostFrequentDisaster.name) : null;
  const meta = stateData ? getDisasterMeta(stateData.mostFrequentDisaster?.name) : null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>🔍 State <span className="gradient-text">Disaster Analysis</span></h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem', fontSize: '0.9rem' }}>
            Select an Indian state to analyze its disaster history
          </p>
        </div>
        {analyzed && (
          <button className="btn btn-primary" onClick={downloadPDF} id="download-pdf-btn">
            <MdDownload /> Download PDF
          </button>
        )}
      </div>

      <div className="page-body">
        {/* Search section */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: 1, minWidth: '220px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Select State
              </label>
              <select
                id="state-select"
                className="select-input"
                value={selectedState}
                onChange={e => setSelectedState(e.target.value)}
              >
                <option value="">-- Choose a State --</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button
              id="analyze-btn"
              className="btn btn-primary"
              onClick={() => handleAnalyze()}
              disabled={loading}
              style={{ minWidth: '140px', height: '48px' }}
            >
              {loading ? '⏳ Analyzing...' : <><MdSearch /> Analyze</>}
            </button>
          </div>
        </div>

        {loading && <div className="loading-overlay"><div className="spinner" /><p>Analyzing {selectedState}...</p></div>}

        {analyzed && stateData && (
          <div id="analysis-report">
            {/* Alert Banner */}
            <div className="alert-banner alert-warning fade-up" style={{ marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem' }}>{meta?.icon}</span>
              <div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>MOST COMMON DISASTER IN {stateData.state.toUpperCase()}</div>
                <div style={{ fontSize: '1.1rem' }}>
                  {stateData.mostFrequentDisaster.name} —{' '}
                  {stateData.disasterDistribution[stateData.mostFrequentDisaster.name]?.percentage}% of all disasters
                </div>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="stat-grid" style={{ marginBottom: '1.5rem' }}>
              {[
                { label: 'Total Disasters', value: stateData.totalDisasters, icon: '⚡', color: '#3b82f6' },
                { label: 'Total Deaths',    value: formatNumber(stateData.totalDeaths), icon: '💀', color: '#ef4444' },
                { label: 'Total Affected',  value: formatNumber(stateData.totalAffected), icon: '👥', color: '#f97316' },
                { label: 'Disaster Types',  value: Object.keys(stateData.disasterDistribution).length, icon: '📊', color: '#a855f7' },
              ].map((s, i) => (
                <div key={i} className="stat-card fade-up" style={{ '--accent-color': s.color, animationDelay: `${i * 0.08}s` }}>
                  <div className="stat-icon" style={{ color: s.color }}>{s.icon}</div>
                  <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Percentage Cards */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              {Object.entries(stateData.disasterDistribution).map(([type, d], i) => {
                const m = getDisasterMeta(type);
                return (
                  <div key={type} className="card fade-up" style={{
                    flex: '1 1 160px', textAlign: 'center', animationDelay: `${i * 0.07}s`,
                    borderColor: m.color + '40',
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>{m.icon}</div>
                    <div style={{ fontSize: '1.6rem', fontWeight: 800, color: m.color }}>{d.percentage}%</div>
                    <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{type}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{d.count} events</div>
                    <div style={{ marginTop: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', overflow: 'hidden', height: '4px' }}>
                      <div style={{ width: `${d.percentage}%`, height: '100%', background: m.color, borderRadius: '4px', transition: 'width 1s ease' }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Charts */}
            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
              <div className="chart-container">
                <div className="chart-title">🥧 Disaster Distribution</div>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100}
                      dataKey="value" paddingAngle={3}
                      label={({ name, pct }) => `${name} ${pct}%`}
                    >
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-container">
                <div className="chart-title">📊 Disaster Count by Type</div>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.08)" />
                    <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="count" name="Events" radius={[4,4,0,0]}>
                      {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Year-wise trend */}
            <div className="chart-container" style={{ marginBottom: '1.5rem' }}>
              <div className="chart-title">📈 Year-wise Disaster Trend in {stateData.state}</div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={stateData.yearTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.08)" />
                  <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="total"  name="Disasters" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="deaths" name="Deaths"    stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Safety Tips */}
            {tips && (
              <div className="card fade-up" style={{ borderColor: (meta?.color || '#3b82f6') + '40' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '2rem' }}>{meta?.icon}</span>
                  <div>
                    <h3 style={{ color: meta?.color }}>
                      {stateData.mostFrequentDisaster.name} Safety Guide
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Most common disaster in {stateData.state}
                    </p>
                  </div>
                </div>

                <div className="grid-3" style={{ gap: '1rem' }}>
                  {[
                    { title: '🎒 Preparedness', items: tips.preparedness, color: '#3b82f6' },
                    { title: '⚠️ Precautions',  items: tips.precautions,  color: '#f97316' },
                    { title: '🔄 Recovery',      items: tips.recovery,     color: '#22c55e' },
                  ].map(section => (
                    <div key={section.title} className="card-glass">
                      <div style={{ fontWeight: 700, marginBottom: '0.75rem', color: section.color }}>
                        {section.title}
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {section.items.map((tip, i) => (
                          <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                            <span style={{ color: section.color, flexShrink: 0 }}>•</span> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div style={{
                  marginTop: '1rem', padding: '0.75rem 1rem',
                  background: 'rgba(59,130,246,0.1)', borderRadius: '8px',
                  border: '1px solid rgba(59,130,246,0.3)',
                  fontSize: '0.85rem', color: 'var(--text-secondary)'
                }}>
                  📞 <strong>Emergency Helpline:</strong> {tips.helpline}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
