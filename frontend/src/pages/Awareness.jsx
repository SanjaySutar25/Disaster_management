import React, { useState } from 'react';
import { DISASTER_META, SAFETY_TIPS } from '../utils/disasterUtils.js';

const TABS = Object.keys(DISASTER_META);

export default function Awareness() {
  const [activeTab, setActiveTab] = useState('Flood');
  const tips = SAFETY_TIPS[activeTab];
  const meta = DISASTER_META[activeTab];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>⚠️ Disaster <span className="gradient-text">Awareness</span></h1>
          <p style={{ color:'var(--text-muted)', marginTop:'0.25rem', fontSize:'0.9rem' }}>
            Preparedness guides and safety tips for every major disaster type
          </p>
        </div>
      </div>
      <div className="page-body">
        {/* Disaster type tabs */}
        <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'1.5rem' }}>
          {TABS.map(type => {
            const m = DISASTER_META[type];
            return (
              <button key={type} onClick={() => setActiveTab(type)}
                className={`btn ${activeTab === type ? 'btn-primary' : 'btn-outline'}`}
                style={{ borderColor: activeTab === type ? m.color : undefined, gap:'0.4rem' }}
              >
                {m.icon} {type}
              </button>
            );
          })}
        </div>

        {/* Hero card */}
        <div className="card fade-up" style={{
          marginBottom:'1.5rem',
          background:`linear-gradient(135deg, ${meta.color}18, ${meta.color}08)`,
          borderColor: meta.color + '40',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:'1.5rem', flexWrap:'wrap' }}>
            <span style={{ fontSize:'4rem' }}>{meta.icon}</span>
            <div>
              <h2 style={{ color: meta.color }}>{activeTab}</h2>
              <p style={{ color:'var(--text-secondary)', marginTop:'0.25rem', fontSize:'0.9rem' }}>
                Complete preparedness, precaution, and recovery guide for {activeTab.toLowerCase()} disasters in India.
              </p>
            </div>
          </div>
        </div>

        {tips && (
          <div className="grid-3" style={{ marginBottom:'1.5rem' }}>
            {[
              { title:'🎒 Preparedness', items: tips.preparedness, color:'#3b82f6', bg:'rgba(59,130,246,0.08)' },
              { title:'⚠️ During Event',  items: tips.precautions,  color:'#f97316', bg:'rgba(249,115,22,0.08)' },
              { title:'🔄 Recovery',      items: tips.recovery,     color:'#22c55e', bg:'rgba(34,197,94,0.08)'  },
            ].map(section => (
              <div key={section.title} className="card" style={{ background: section.bg, borderColor: section.color + '30' }}>
                <h3 style={{ color: section.color, marginBottom:'1rem' }}>{section.title}</h3>
                <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                  {section.items.map((tip, i) => (
                    <li key={i} style={{ display:'flex', gap:'0.6rem', alignItems:'flex-start', fontSize:'0.875rem', color:'var(--text-secondary)', lineHeight:1.6 }}>
                      <span style={{
                        background: section.color, color:'#fff',
                        borderRadius:'50%', width:'20px', height:'20px',
                        display:'inline-flex', alignItems:'center', justifyContent:'center',
                        fontSize:'0.65rem', fontWeight:700, flexShrink:0, marginTop:'2px'
                      }}>{i + 1}</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {tips?.helpline && (
          <div className="alert-banner alert-info">
            <span style={{ fontSize:'1.5rem' }}>📞</span>
            <div>
              <div style={{ fontSize:'0.75rem', opacity:0.7, marginBottom:'0.2rem' }}>EMERGENCY HELPLINES</div>
              <div style={{ fontWeight:600 }}>{tips.helpline}</div>
            </div>
          </div>
        )}

        {/* General DOs and DON'Ts */}
        <div className="grid-2" style={{ marginTop:'1.5rem' }}>
          <div className="card" style={{ borderColor:'rgba(34,197,94,0.3)', background:'rgba(34,197,94,0.05)' }}>
            <h3 style={{ color:'#22c55e', marginBottom:'1rem' }}>✅ General DOs</h3>
            {['Stay calm and follow official instructions','Keep emergency kit ready at all times',
              'Have an emergency contact list and meeting point','Stay informed via All India Radio / TV',
              'Help neighbours especially elderly and children','Follow designated evacuation routes'].map((item, i) => (
              <div key={i} style={{ display:'flex', gap:'0.5rem', marginBottom:'0.5rem', fontSize:'0.85rem', color:'var(--text-secondary)' }}>
                <span style={{ color:'#22c55e' }}>✓</span> {item}
              </div>
            ))}
          </div>
          <div className="card" style={{ borderColor:'rgba(239,68,68,0.3)', background:'rgba(239,68,68,0.05)' }}>
            <h3 style={{ color:'#ef4444', marginBottom:'1rem' }}>❌ General DON'Ts</h3>
            {['Do not panic or spread rumours','Do not ignore official warnings and alerts',
              'Do not return to affected area before all-clear','Do not drive through floodwater or fire',
              'Do not use elevators during earthquakes','Do not hoard essential supplies'].map((item, i) => (
              <div key={i} style={{ display:'flex', gap:'0.5rem', marginBottom:'0.5rem', fontSize:'0.85rem', color:'var(--text-secondary)' }}>
                <span style={{ color:'#ef4444' }}>✗</span> {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
