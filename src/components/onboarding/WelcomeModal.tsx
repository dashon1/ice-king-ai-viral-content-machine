import React from 'react';
import { Zap, Sparkles, ArrowRight, X } from 'lucide-react';
import { useOnboarding } from '../../context/OnboardingContext';

const WelcomeModal: React.FC = () => {
  const { showWelcome, startTour, skipTour } = useOnboarding();

  if (!showWelcome) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={skipTour} />
      
      {/* Modal */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-yellow-400/30 shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Golden glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-orange-500/10 pointer-events-none" />
        
        {/* Close button */}
        <button
          onClick={skipTour}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="relative p-8 text-center">
          {/* Logo */}
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-yellow-500/30 animate-pulse">
            <Zap className="w-10 h-10 text-slate-900" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-white mb-2">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Ice King AI</span>
          </h1>
          <p className="text-yellow-400 font-semibold mb-4">Viral Content Machine</p>

          {/* Description */}
          <p className="text-slate-300 mb-8 leading-relaxed">
            Create viral content that captivates audiences across all platforms. 
            Let AI supercharge your content strategy with powerful tools designed for creators.
          </p>

          {/* Features preview */}
          <div className="flex justify-center gap-4 mb-8">
            {['AI Generation', 'Multi-Platform', 'Analytics'].map((feature) => (
              <div key={feature} className="flex items-center gap-1 text-xs text-blue-200">
                <Sparkles className="w-3 h-3 text-yellow-400" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={startTour}
              className="w-full py-3 px-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-bold rounded-lg hover:from-yellow-300 hover:to-orange-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/30"
            >
              <span>Start Tour</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={skipTour}
              className="w-full py-3 px-6 text-slate-400 hover:text-white transition-colors text-sm"
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
