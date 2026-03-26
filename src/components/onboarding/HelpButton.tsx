import React, { useState } from 'react';
import { HelpCircle, Play, X } from 'lucide-react';
import { useOnboarding } from '../../context/OnboardingContext';

const HelpButton: React.FC = () => {
  const { restartTour, showTour, showWelcome } = useOnboarding();
  const [showTooltip, setShowTooltip] = useState(false);

  // Don't show help button during tour or welcome modal
  if (showTour || showWelcome) return null;

  return (
    <div className="fixed top-6 left-6 z-[99999]">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute top-full left-0 mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-xl p-3 w-48 animate-in fade-in slide-in-from-top-2 duration-200">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-white"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="text-xs text-slate-300 mb-3">Need help navigating?</p>
          <button
            onClick={() => {
              restartTour();
              setShowTooltip(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg text-xs hover:from-yellow-300 hover:to-orange-400 transition-all"
          >
            <Play className="w-3 h-3" />
            Start Tour
          </button>
        </div>
      )}

      {/* Help button with pulsing animation */}
      <div className="relative">
        {/* Pulsing ring effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-ping opacity-20 pointer-events-none" />
        
        {/* Help button */}
        <button
          onClick={() => setShowTooltip(!showTooltip)}
          className="relative w-14 h-14 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/30 hover:from-yellow-300 hover:to-orange-400 transition-all hover:scale-110 group animate-pulse"
          title="Help & Tour"
          aria-label="Open help and tour guide"
        >
          <HelpCircle className="w-7 h-7 text-slate-900 group-hover:rotate-12 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default HelpButton;
