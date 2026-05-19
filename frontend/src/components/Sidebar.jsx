import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  MdDashboard, MdSearch, MdMap, MdCompareArrows,
  MdWarning, MdInfo, MdChevronLeft, MdChevronRight,
  MdLightMode, MdDarkMode, MdMenu, MdPhone
} from 'react-icons/md';

const NAV_ITEMS = [
  { path: '/',          icon: <MdDashboard />,     label: 'Dashboard'    },
  { path: '/analyze',   icon: <MdSearch />,         label: 'Analyze State'},
  { path: '/map',       icon: <MdMap />,            label: 'India Map'    },
  { path: '/compare',   icon: <MdCompareArrows />,  label: 'Compare'      },
  { path: '/awareness', icon: <MdWarning />,        label: 'Awareness'    },
  { path: '/helpline',  icon: <MdPhone />,          label: 'Helplines'    },
  { path: '/about',     icon: <MdInfo />,           label: 'About'        },
];

export default function Sidebar({ darkMode, onToggleDark }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close mobile sidebar on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          display: 'none',
          position: 'fixed', top: '1rem', left: '1rem',
          zIndex: 200, background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px', padding: '0.5rem',
          color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1.4rem'
        }}
        id="sidebar-mobile-btn"
      >
        <MdMenu />
      </button>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.6)', zIndex: 99,
          }}
        />
      )}

      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'open' : ''}`}
        id="main-sidebar"
      >
        {/* Logo */}
        <div style={{
          padding: collapsed ? '1.25rem 0.75rem' : '1.25rem 1.25rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex', alignItems: 'center',
          gap: '0.75rem', overflow: 'hidden'
        }}>
          <span style={{ fontSize: '1.8rem', flexShrink: 0 }}>🛡️</span>
          {!collapsed && (
            <div>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                DisasterShield
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>India Platform</div>
            </div>
          )}
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, padding: '0.75rem 0.5rem', overflow: 'auto' }}>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: collapsed ? '0.75rem' : '0.75rem 1rem',
                borderRadius: '8px', marginBottom: '0.25rem',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                background: isActive
                  ? 'linear-gradient(135deg,rgba(59,130,246,0.3),rgba(6,182,212,0.2))'
                  : 'transparent',
                border: isActive ? '1px solid rgba(59,130,246,0.4)' : '1px solid transparent',
                textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500,
                transition: 'all 0.2s ease',
                justifyContent: collapsed ? 'center' : 'flex-start',
                whiteSpace: 'nowrap', overflow: 'hidden',
              })}
              title={collapsed ? item.label : undefined}
            >
              <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom controls */}
        <div style={{
          padding: '0.75rem 0.5rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex', flexDirection: 'column', gap: '0.5rem'
        }}>
          {/* Dark mode toggle */}
          <button
            onClick={onToggleDark}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: collapsed ? '0.75rem' : '0.75rem 1rem',
              borderRadius: '8px', cursor: 'pointer',
              background: 'transparent', border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)', fontSize: '0.9rem',
              justifyContent: collapsed ? 'center' : 'flex-start',
              transition: 'all 0.2s',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>
              {darkMode ? <MdLightMode /> : <MdDarkMode />}
            </span>
            {!collapsed && <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
          </button>

          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expand' : 'Collapse'}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: collapsed ? '0.75rem' : '0.75rem 1rem',
              borderRadius: '8px', cursor: 'pointer',
              background: 'transparent', border: '1px solid var(--border-color)',
              color: 'var(--text-muted)', fontSize: '0.9rem',
              justifyContent: collapsed ? 'center' : 'flex-start',
              transition: 'all 0.2s',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>
              {collapsed ? <MdChevronRight /> : <MdChevronLeft />}
            </span>
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Mobile CSS override */}
      <style>{`
        @media (max-width: 768px) {
          #sidebar-mobile-btn { display: flex !important; align-items: center; }
        }
      `}</style>
    </>
  );
}
