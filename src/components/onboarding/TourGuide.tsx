import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, CheckCircle } from 'lucide-react';
import { useOnboarding, tourSteps } from '../../context/OnboardingContext';

const TourGuide: React.FC = () => {
  const { showTour, currentStep, totalSteps, nextStep, prevStep, endTour } = useOnboarding();
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [dontShowAgain, setDontShowAgain] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const step = tourSteps[currentStep];

  useEffect(() => {
    if (!showTour || !step) return;

    // Navigate to the correct page if needed
    if (location.pathname !== step.path) {
      navigate(step.path);
    }

    // Find and highlight the target element
    const findTarget = () => {
      const target = document.querySelector(step.selector);
      if (target) {
        const rect = target.getBoundingClientRect();
        setTargetRect(rect);
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    // Small delay to allow navigation and DOM updates
    const timer = setTimeout(findTarget, 100);
    window.addEventListener('resize', findTarget);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', findTarget);
    };
  }, [showTour, currentStep, step, location.pathname, navigate]);

  if (!showTour || !step) return null;

  const isLastStep = currentStep === totalSteps - 1;

  // Calculate tooltip position
  const getTooltipStyle = () => {
    if (!targetRect) return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    
    const tooltipWidth = 320;
    const tooltipHeight = 200;
    const padding = 16;
    
    let top = targetRect.bottom + padding;
    let left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
    
    // Adjust if tooltip goes off screen
    if (left < padding) left = padding;
    if (left + tooltipWidth > window.innerWidth - padding) {
      left = window.innerWidth - tooltipWidth - padding;
    }
    if (top + tooltipHeight > window.innerHeight - padding) {
      top = targetRect.top - tooltipHeight - padding;
    }
    
    return { top: `${top}px`, left: `${left}px` };
  };

  return (
    <div className="fixed inset-0 z-[99999] pointer-events-none">
      {/* Overlay with spotlight */}
      <svg className="absolute inset-0 w-full h-full pointer-events-auto">
        <defs>
          <mask id="spotlight-mask">
            <rect width="100%" height="100%" fill="white" />
            {targetRect && (
              <rect
                x={targetRect.left - 8}
                y={targetRect.top - 8}
                width={targetRect.width + 16}
                height={targetRect.height + 16}
                rx="8"
                fill="black"
              />
            )}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(0, 0, 0, 0.8)"
          mask="url(#spotlight-mask)"
        />
      </svg>

      {/* Highlight border */}
      {targetRect && (
        <div
          className="absolute border-2 border-yellow-400 rounded-lg pointer-events-none shadow-[0_0_20px_rgba(250,204,21,0.5)] animate-pulse"
          style={{
            top: targetRect.top - 8,
            left: targetRect.left - 8,
            width: targetRect.width + 16,
            height: targetRect.height + 16,
          }}
        />
      )}

      {/* Tooltip */}
      <div
        className="absolute bg-slate-900 border border-yellow-400/50 rounded-xl shadow-2xl shadow-yellow-500/20 p-5 w-80 pointer-events-auto animate-in fade-in slide-in-from-bottom-4 duration-300"
        style={getTooltipStyle()}
      >
        {/* Progress */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-yellow-400 font-semibold">
            Step {currentStep + 1} of {totalSteps}
          </span>
          <button
            onClick={() => endTour(dontShowAgain)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-slate-700 rounded-full mb-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-white mb-2">{step.label}</h3>
        <p className="text-slate-300 text-sm mb-4 leading-relaxed">{step.description}</p>

        {/* Don't show again checkbox (only on last step) */}
        {isLastStep && (
          <label className="flex items-center gap-2 mb-4 cursor-pointer">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-yellow-400 focus:ring-yellow-400"
            />
            <span className="text-xs text-slate-400">Don't show this tour again</span>
          </label>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          
          <button
            onClick={() => endTour(dontShowAgain)}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            Skip tour
          </button>

          <button
            onClick={nextStep}
            className="flex items-center gap-1 px-4 py-1.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg text-sm hover:from-yellow-300 hover:to-orange-400 transition-all"
          >
            {isLastStep ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Finish
              </>
            ) : (
              <>
                Next
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourGuide;
