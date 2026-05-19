import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import { MdTrendingUp, MdLocationOn, MdWarning, MdPeople } from 'react-icons/md';
import { fetchDashboard } from '../services/api.js';
import { getDisasterMeta, formatNumber } from '../utils/disasterUtils.js';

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
        <div key={i} style={{ color: p.color, marginBottom: '0.2rem' }}>
          {p.name}: <strong>{formatNumber(p.value)}</strong>
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loading-overlay">
      <div className="spinner" />
      <p>Loading dashboard data...</p>
    </div>
  );

  if (!data) return <div className="loading-overlay"><p>Failed to load data. Is the backend running?</p></div>;

  const pieData = Object.entries(data.nationalDisasterDistribution).map(([name, d]) => ({
    name, value: d.count, pct: d.percentage
  }));

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>
            🏠 National <span className="gradient-text">Dashboard</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem', fontSize: '0.9rem' }}>
            India-wide disaster analytics — all states, all years
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/analyze')}>
          🔍 Analyze a State
        </button>
      </div>

      <div className="page-body">
        {/* Stat Cards */}
        <div className="stat-grid" style={{ marginBottom: '1.5rem' }}>
          {[
            { icon: <MdWarning />, label: 'Total Disasters', value: data.totalDisasters, color: '#3b82f6' },
            { icon: <MdLocationOn />, label: 'States Covered', value: data.totalStates, color: '#a855f7' },
            { icon: '💀', label: 'Total Deaths', value: formatNumber(data.totalDeaths), color: '#ef4444' },
            { icon: <MdPeople />, label: 'People Affected', value: formatNumber(data.totalAffected), color: '#f97316' },
          ].map((s, i) => (
            <div key={i} className="stat-card fade-up" style={{ '--accent-color': s.color, animationDelay: `${i * 0.1}s` }}>
              <div className="stat-icon" style={{ color: s.color }}>{s.icon}</div>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          {/* Year-wise trend */}
          <div className="chart-container">
            <div className="chart-title"><MdTrendingUp style={{ color: '#3b82f6' }} /> Year-wise Disaster Trend</div>
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={data.yearTrend}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.08)" />
                <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="total" name="Disasters" stroke="#3b82f6" fill="url(#colorTotal)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Disaster type pie */}
          <div className="chart-container">
            <div className="chart-title">🥧 National Disaster Distribution</div>
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                  dataKey="value" paddingAngle={3}
                  label={({ name, pct }) => `${name} ${pct}%`}
                  labelLine={{ stroke: 'rgba(99,179,237,0.4)' }}
                >
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          {/* Top states bar */}
          <div className="chart-container">
            <div className="chart-title">🏆 Top 10 Affected States</div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.topAffectedStates} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.08)" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} />
                <YAxis type="category" dataKey="state" tick={{ fill: '#94a3b8', fontSize: 11 }} width={110} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Disasters" radius={[0, 4, 4, 0]}>
                  {data.topAffectedStates.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Deaths by year */}
          <div className="chart-container">
            <div className="chart-title">💀 Deaths by Year (National)</div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.yearTrend}>
                <defs>
                  <linearGradient id="deathGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#7f1d1d" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.08)" />
                <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="deaths" name="Deaths" fill="url(#deathGrad)" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* State Ranking Table */}
        <div className="chart-container">
          <div className="chart-title">📋 State Ranking Table</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th><th>State</th><th>Disasters</th><th>Deaths</th><th>Affected</th>
                </tr>
              </thead>
              <tbody>
                {data.topAffectedStates.map((s, i) => (
                  <tr key={s.state} style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/analyze?state=${encodeURIComponent(s.state)}`)}>
                    <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                    <td style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>{s.state}</td>
                    <td>{s.count}</td>
                    <td style={{ color: '#f87171' }}>{formatNumber(s.deaths)}</td>
                    <td style={{ color: '#fb923c' }}>{formatNumber(s.affected)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
