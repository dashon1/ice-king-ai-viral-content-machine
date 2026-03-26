import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useTheme } from '../context/ThemeContext';

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-gray-100' : 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900'}`}>
      {/* Golden Particles */}
      {theme === 'dark' && (
        <div className="golden-particles">
          <div className="golden-particle"></div>
          <div className="golden-particle"></div>
          <div className="golden-particle"></div>
          <div className="golden-particle"></div>
          <div className="golden-particle"></div>
          <div className="golden-particle"></div>
        </div>
      )}

      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <main className="md:ml-64 min-h-screen flex flex-col">
        <div className="flex-1 p-4 md:p-6 pt-16 md:pt-6">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
};

export default Layout;
