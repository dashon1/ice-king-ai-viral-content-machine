import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Zap, Calendar, BookOpen, BarChart3, TrendingUp, 
  Users, Globe, Shuffle, Mic2, Download, RefreshCw, 
  History, Sun, Moon, X, Menu
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { to: '/', icon: Zap, label: 'Generate Content', tourId: 'generate' },
    { to: '/calendar', icon: Calendar, label: 'Content Calendar', tourId: 'calendar' },
    { to: '/templates', icon: BookOpen, label: 'Templates Library', tourId: 'templates' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics Dashboard', tourId: 'analytics' },
    { to: '/trends', icon: TrendingUp, label: 'Trending Hashtags', tourId: 'trends' },
    { to: '/competitor', icon: Users, label: 'Competitor Analyzer', tourId: 'competitor' },
    { to: '/languages', icon: Globe, label: 'Multi-Language', tourId: 'languages' },
    { to: '/variations', icon: Shuffle, label: 'Content Variations', tourId: 'variations' },
    { to: '/brand-voice', icon: Mic2, label: 'Brand Voice Presets', tourId: 'brand-voice' },
    { to: '/export', icon: Download, label: 'Export Options', tourId: 'export' },
    { to: '/repurpose', icon: RefreshCw, label: 'Content Repurposing', tourId: 'repurpose' },
    { to: '/history', icon: History, label: 'Content History', tourId: 'history' },
  ];

  const tooltips: Record<string, string> = {
    generate: 'Create viral content for any niche',
    calendar: 'Plan and schedule your posts',
    templates: 'Save and reuse winning content',
    analytics: 'Track your content performance',
    trends: 'Discover what\'s trending',
    competitor: 'Learn from competitors',
    languages: 'Reach global audiences',
    variations: 'A/B test your content',
    'brand-voice': 'Create consistent messaging',
    export: 'Download in any format',
    repurpose: 'One content, all platforms',
    history: 'Access past generations',
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 md:hidden bg-slate-800/90 backdrop-blur-sm p-2 rounded-lg border border-slate-700 text-white"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full z-40 w-64 
        bg-slate-900/95 backdrop-blur-sm border-r border-slate-700
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
      `}>
        {/* Logo */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center golden-sparkle">
              <Zap className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="font-bold text-white text-sm golden-glow-headline">Ice King AI</h1>
              <p className="text-xs text-blue-200">Viral Content Machine</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-2 overflow-y-auto h-[calc(100vh-140px)] custom-scrollbar">
          {navItems.map(({ to, icon: Icon, label, tourId }) => (
            <NavLink
              key={to}
              to={to}
              data-tour={tourId}
              title={tooltips[tourId]}
              onClick={() => window.innerWidth < 768 && onToggle()}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all group relative
                ${isActive 
                  ? 'bg-gradient-to-r from-yellow-400/20 to-orange-500/20 text-yellow-400 border border-yellow-400/30' 
                  : 'text-blue-200 hover:bg-slate-800 hover:text-white'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{label}</span>
              {/* Hover tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-xs text-slate-300 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap border border-slate-700 z-50 pointer-events-none">
                {tooltips[tourId]}
              </div>
            </NavLink>
          ))}
        </nav>

        {/* Theme Toggle */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700 bg-slate-900/95">
          <button
            onClick={toggleTheme}
            data-tour="theme"
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-blue-200 hover:text-white transition-all"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-5 h-5 text-yellow-400" />
                <span className="text-sm">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-5 h-5 text-cyan-400" />
                <span className="text-sm">Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
