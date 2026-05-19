import React from 'react';

const HELPLINES = [
  { name:'National Disaster Management Authority (NDMA)', number:'1078', icon:'🛡️', color:'#3b82f6', desc:'24×7 national disaster helpline' },
  { name:'National Disaster Response Force (NDRF)',       number:'011-24363260', icon:'🚨', color:'#ef4444', desc:'Search & rescue operations' },
  { name:'Ambulance / Medical Emergency',                 number:'108',         icon:'🚑', color:'#22c55e', desc:'Emergency medical services' },
  { name:'Police',                                        number:'100',         icon:'👮', color:'#a855f7', desc:'Law & order emergency' },
  { name:'Fire Brigade',                                  number:'101',         icon:'🔥', color:'#f97316', desc:'Fire rescue services' },
  { name:'Flood Control Room',                            number:'1070',        icon:'🌊', color:'#06b6d4', desc:'Flood relief & control' },
  { name:'India Meteorological Department (IMD)',         number:'7733',        icon:'🌤️', color:'#eab308', desc:'Weather & cyclone warnings' },
  { name:'PM Kisan Helpline (Agriculture)',               number:'155261',      icon:'🌾', color:'#22c55e', desc:'Crop damage & drought relief' },
  { name:'Child Helpline',                                number:'1098',        icon:'👶', color:'#ec4899', desc:'Child safety in disasters' },
  { name:'Women Helpline',                                number:'181',         icon:'👩', color:'#f43f5e', desc:'Women safety in emergencies' },
  { name:'Railway Emergency',                             number:'182',         icon:'🚂', color:'#64748b', desc:'Rail disaster helpline' },
  { name:'Coast Guard',                                   number:'1554',        icon:'⛵', color:'#0ea5e9', desc:'Maritime & coastal emergencies' },
];

const SDMA = [
  { state:'Andhra Pradesh', number:'1800-599-4112' },
  { state:'Assam',          number:'1800-345-3568' },
  { state:'Bihar',          number:'0612-2294204' },
  { state:'Gujarat',        number:'079-23259283' },
  { state:'Himachal Pradesh',number:'0177-2629898' },
  { state:'Karnataka',      number:'080-22340676' },
  { state:'Kerala',         number:'0471-2364424' },
  { state:'Maharashtra',    number:'022-22027990' },
  { state:'Odisha',         number:'0674-2534177' },
  { state:'Rajasthan',      number:'0141-2227979' },
  { state:'Tamil Nadu',     number:'044-28414747' },
  { state:'Uttar Pradesh',  number:'0522-2615415' },
  { state:'Uttarakhand',    number:'1905' },
  { state:'West Bengal',    number:'1070' },
];

export default function Helpline() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ fontSize:'1.8rem' }}>📞 Emergency <span className="gradient-text">Helplines</span></h1>
          <p style={{ color:'var(--text-muted)', marginTop:'0.25rem', fontSize:'0.9rem' }}>
            National and state-level emergency contact numbers
          </p>
        </div>
      </div>
      <div className="page-body">
        <div className="alert-banner alert-danger" style={{ marginBottom:'1.5rem' }}>
          <span style={{ fontSize:'1.5rem' }}>🚨</span>
          <div>
            <div style={{ fontWeight:700 }}>In case of immediate life-threatening emergency</div>
            <div style={{ fontSize:'1.4rem', fontWeight:900, letterSpacing:'0.1em' }}>CALL 112 — National Emergency Number</div>
          </div>
        </div>

        {/* National helplines */}
        <h3 style={{ marginBottom:'1rem', color:'var(--text-secondary)' }}>🇮🇳 National Helplines</h3>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:'1rem', marginBottom:'2rem' }}>
          {HELPLINES.map((h, i) => (
            <div key={i} className="card fade-up" style={{ borderLeft:`3px solid ${h.color}`, animationDelay:`${i * 0.05}s` }}>
              <div style={{ display:'flex', alignItems:'flex-start', gap:'0.75rem' }}>
                <span style={{ fontSize:'1.8rem' }}>{h.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:'0.85rem', marginBottom:'0.25rem', color:'var(--text-primary)' }}>{h.name}</div>
                  <div style={{ fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:'0.5rem' }}>{h.desc}</div>
                  <a href={`tel:${h.number}`} style={{
                    display:'inline-flex', alignItems:'center', gap:'0.4rem',
                    padding:'0.3rem 0.8rem', background: h.color + '20',
                    color: h.color, borderRadius:'6px', textDecoration:'none',
                    fontWeight:700, fontSize:'1rem', letterSpacing:'0.05em',
                    border:`1px solid ${h.color}40`, transition:'all 0.2s',
                  }}>
                    📞 {h.number}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* State SDMAs */}
        <h3 style={{ marginBottom:'1rem', color:'var(--text-secondary)' }}>🏛️ State Disaster Management Authorities</h3>
        <div className="chart-container">
          <table className="data-table">
            <thead>
              <tr><th>State</th><th>SDMA Helpline</th><th>Action</th></tr>
            </thead>
            <tbody>
              {SDMA.map((s, i) => (
                <tr key={i}>
                  <td style={{ fontWeight:600, color:'var(--text-primary)' }}>📍 {s.state}</td>
                  <td style={{ color:'#60a5fa', fontWeight:700, letterSpacing:'0.05em' }}>{s.number}</td>
                  <td>
                    <a href={`tel:${s.number}`} className="btn btn-outline" style={{ padding:'0.3rem 0.8rem', fontSize:'0.8rem' }}>
                      📞 Call
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tips box */}
        <div className="card" style={{ marginTop:'1.5rem', background:'rgba(34,197,94,0.06)', borderColor:'rgba(34,197,94,0.3)' }}>
          <h3 style={{ color:'#22c55e', marginBottom:'0.75rem' }}>💡 Before You Call</h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'0.5rem' }}>
            {[
              'Stay calm and speak clearly','Give your exact location first',
              'Describe the emergency type','State number of people affected',
              'Follow dispatcher instructions','Do not hang up unless told to',
            ].map((tip, i) => (
              <div key={i} style={{ display:'flex', gap:'0.5rem', fontSize:'0.85rem', color:'var(--text-secondary)' }}>
                <span style={{ color:'#22c55e' }}>✓</span> {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
