import React from 'react';

const FEATURES = [
  { icon:'📊', title:'State Analysis',     desc:'Filter disaster records by state, compute type percentages, and view pie/bar charts.' },
  { icon:'🗺️', title:'India Map',          desc:'Interactive SVG map showing disaster intensity for every state with hover tooltips.' },
  { icon:'⚖️', title:'State Comparison',   desc:'Compare up to 5 states simultaneously with grouped bar and radar charts.' },
  { icon:'⚠️', title:'Safety Awareness',   desc:'Detailed preparedness, precaution and recovery guides for 8 disaster types.' },
  { icon:'📞', title:'Emergency Helplines', desc:'Complete directory of national and state-level emergency contact numbers.' },
  { icon:'📥', title:'PDF Reports',         desc:'Download state analysis reports as PDF with charts and safety tips included.' },
];

const TECH = [
  { label:'React.js',     color:'#61dafb', icon:'⚛️' },
  { label:'Vite',         color:'#646cff', icon:'⚡' },
  { label:'Recharts',     color:'#22c55e', icon:'📈' },
  { label:'React Router', color:'#ca4245', icon:'🔀' },
  { label:'Node.js',      color:'#68a063', icon:'🟢' },
  { label:'Express.js',   color:'#fff',    icon:'🚀' },
  { label:'Axios',        color:'#5a29e4', icon:'🔗' },
  { label:'jsPDF',        color:'#f97316', icon:'📄' },
];

export default function About() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ fontSize:'1.8rem' }}>ℹ️ About <span className="gradient-text">DisasterShield India</span></h1>
          <p style={{ color:'var(--text-muted)', marginTop:'0.25rem', fontSize:'0.9rem' }}>
            An open platform for disaster awareness and resilience research
          </p>
        </div>
      </div>
      <div className="page-body">
        {/* Hero */}
        <div className="card fade-up" style={{
          marginBottom:'1.5rem',
          background:'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(168,85,247,0.08))',
          borderColor:'rgba(59,130,246,0.3)', textAlign:'center', padding:'3rem 2rem'
        }}>
          <div style={{ fontSize:'4rem', marginBottom:'1rem' }}>🛡️</div>
          <h2 className="gradient-text" style={{ marginBottom:'1rem' }}>DisasterShield India</h2>
          <p style={{ color:'var(--text-secondary)', maxWidth:'600px', margin:'0 auto', lineHeight:1.8, fontSize:'0.95rem' }}>
            DisasterShield India is a comprehensive web platform that analyzes historical disaster data
            across Indian states, helping citizens, researchers, and policymakers understand disaster
            patterns and build community resilience through data-driven insights.
          </p>
        </div>

        {/* Features */}
        <h3 style={{ marginBottom:'1rem', color:'var(--text-secondary)' }}>🚀 Platform Features</h3>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:'1rem', marginBottom:'2rem' }}>
          {FEATURES.map((f, i) => (
            <div key={i} className="card fade-up" style={{ animationDelay:`${i * 0.08}s` }}>
              <span style={{ fontSize:'2rem', marginBottom:'0.75rem', display:'block' }}>{f.icon}</span>
              <h3 style={{ marginBottom:'0.5rem' }}>{f.title}</h3>
              <p style={{ fontSize:'0.85rem', color:'var(--text-muted)', lineHeight:1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <h3 style={{ marginBottom:'1rem', color:'var(--text-secondary)' }}>🛠️ Technology Stack</h3>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'0.75rem', marginBottom:'2rem' }}>
          {TECH.map((t, i) => (
            <div key={i} style={{
              display:'flex', alignItems:'center', gap:'0.5rem',
              padding:'0.5rem 1rem', borderRadius:'999px',
              border:`1px solid ${t.color}40`, background:`${t.color}10`,
              color: t.color, fontSize:'0.85rem', fontWeight:600
            }}>
              {t.icon} {t.label}
            </div>
          ))}
        </div>

        {/* Dataset info */}
        <div className="card" style={{ background:'rgba(6,182,212,0.06)', borderColor:'rgba(6,182,212,0.3)' }}>
          <h3 style={{ color:'#22d3ee', marginBottom:'0.75rem' }}>📂 Dataset Information</h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'0.5rem' }}>
            {[
              ['Source',     'Historical India Disaster Records'],
              ['Coverage',   '30 States & UTs'],
              ['Time Range', '2001–2023'],
              ['Records',    '200+ Disaster Events'],
              ['Fields',     'State, Type, Year, Deaths, Affected'],
              ['Format',     'JSON (converted from Excel)'],
            ].map(([k, v]) => (
              <div key={k} style={{ fontSize:'0.85rem' }}>
                <span style={{ color:'var(--text-muted)' }}>{k}: </span>
                <strong style={{ color:'var(--text-primary)' }}>{v}</strong>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop:'1.5rem', textAlign:'center', color:'var(--text-muted)', fontSize:'0.8rem' }}>
          Built with ❤️ for disaster resilience • Data is for educational/research purposes
        </div>
      </div>
    </div>
  );
}
