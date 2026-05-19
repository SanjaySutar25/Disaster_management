import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Dashboard   from './pages/Dashboard.jsx';
import Analyze     from './pages/Analyze.jsx';
import MapPage     from './pages/MapPage.jsx';
import Compare     from './pages/Compare.jsx';
import Awareness   from './pages/Awareness.jsx';
import Helpline    from './pages/Helpline.jsx';
import About       from './pages/About.jsx';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? '' : 'light';
  }, [darkMode]);

  return (
    <div className="app-layout">
      <Sidebar
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(d => !d)}
        onCollapse={setSidebarCollapsed}
      />
      <main className={`main-content ${sidebarCollapsed ? 'expanded' : ''}`}>
        <Routes>
          <Route path="/"          element={<Dashboard />}  />
          <Route path="/analyze"   element={<Analyze />}    />
          <Route path="/map"       element={<MapPage />}    />
          <Route path="/compare"   element={<Compare />}    />
          <Route path="/awareness" element={<Awareness />}  />
          <Route path="/helpline"  element={<Helpline />}   />
          <Route path="/about"     element={<About />}      />
        </Routes>
      </main>
    </div>
  );
}
