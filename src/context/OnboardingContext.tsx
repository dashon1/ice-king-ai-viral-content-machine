import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface OnboardingContextType {
  isFirstVisit: boolean;
  showWelcome: boolean;
  showTour: boolean;
  currentStep: number;
  totalSteps: number;
  setShowWelcome: (show: boolean) => void;
  startTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
  skipTour: () => void;
  endTour: (dontShowAgain?: boolean) => void;
  restartTour: () => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

const STORAGE_KEY = 'ice-king-onboarding-completed';

export const tourSteps = [
  { id: 'generate', path: '/', label: 'Content Generator', description: 'Create viral content for any niche with AI-powered generation', selector: '[data-tour="generate"]' },
  { id: 'calendar', path: '/calendar', label: 'Content Calendar', description: 'Plan and schedule your posts for optimal engagement', selector: '[data-tour="calendar"]' },
  { id: 'templates', path: '/templates', label: 'Templates Library', description: 'Save and reuse winning content formulas', selector: '[data-tour="templates"]' },
  { id: 'analytics', path: '/analytics', label: 'Analytics Dashboard', description: 'Track your content performance and insights', selector: '[data-tour="analytics"]' },
  { id: 'trends', path: '/trends', label: 'Trend Integration', description: 'Discover what\'s trending and ride the wave', selector: '[data-tour="trends"]' },
  { id: 'competitor', path: '/competitor', label: 'Competitor Analyzer', description: 'Learn from competitors\' successful strategies', selector: '[data-tour="competitor"]' },
  { id: 'languages', path: '/languages', label: 'Multi-Language', description: 'Reach global audiences in 50+ languages', selector: '[data-tour="languages"]' },
  { id: 'variations', path: '/variations', label: 'Variations Generator', description: 'A/B test your content for maximum impact', selector: '[data-tour="variations"]' },
  { id: 'brand-voice', path: '/brand-voice', label: 'Brand Voice', description: 'Create consistent messaging across all content', selector: '[data-tour="brand-voice"]' },
  { id: 'export', path: '/export', label: 'Export Options', description: 'Download in any format - images, docs, or code', selector: '[data-tour="export"]' },
  { id: 'repurpose', path: '/repurpose', label: 'Content Repurposing', description: 'One content piece, optimized for all platforms', selector: '[data-tour="repurpose"]' },
  { id: 'history', path: '/history', label: 'History', description: 'Access and reuse past generations anytime', selector: '[data-tour="history"]' },
  { id: 'theme', path: '/', label: 'Theme Toggle', description: 'Customize your experience with light or dark mode', selector: '[data-tour="theme"]' },
];

export const OnboardingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Small delay to ensure DOM is ready and avoid React StrictMode double-render issues
    const timer = setTimeout(() => {
      const completed = localStorage.getItem(STORAGE_KEY);
      if (!completed) {
        setIsFirstVisit(true);
        setShowWelcome(true);
      }
      setIsInitialized(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const startTour = () => {
    setShowWelcome(false);
    setShowTour(true);
    setCurrentStep(0);
  };

  const nextStep = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      endTour();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const skipTour = () => {
    setShowWelcome(false);
    setShowTour(false);
    localStorage.setItem(STORAGE_KEY, 'true');
  };

  const endTour = (dontShowAgain = true) => {
    setShowTour(false);
    if (dontShowAgain) {
      localStorage.setItem(STORAGE_KEY, 'true');
    }
  };

  const restartTour = () => {
    setCurrentStep(0);
    setShowTour(true);
  };

  return (
    <OnboardingContext.Provider value={{
      isFirstVisit,
      showWelcome,
      showTour,
      currentStep,
      totalSteps: tourSteps.length,
      setShowWelcome,
      startTour,
      nextStep,
      prevStep,
      skipTour,
      endTour,
      restartTour,
    }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return context;
};
