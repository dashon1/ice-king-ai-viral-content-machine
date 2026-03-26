import React from 'react';
import { Users, TrendingUp } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="px-4 py-6 border-t border-slate-700 footer-sparkles">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 sparkle-burst">
            <div className="ice-king-profile-container">
              <img 
                src="/images/ice-king-profile.jpg" 
                alt="Ice King Profile"
                className="ice-king-profile"
              />
            </div>
            <span className="text-blue-200 font-medium">
              Created by{' '}
              <a 
                href="http://www.youtube.com/@Iceking-612" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ice-king-link"
              >
                Ice King
              </a>
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-blue-300">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4 golden-icon-glow" />
              Trusted by Creators
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 golden-icon-glow" />
              Proven Results
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
