import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { OnboardingProvider } from './context/OnboardingContext';
import Layout from './components/Layout';
import GenerateContent from './pages/GenerateContent';
import ContentCalendar from './pages/ContentCalendar';
import TemplatesLibrary from './pages/TemplatesLibrary';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import TrendingHashtags from './pages/TrendingHashtags';
import CompetitorAnalyzer from './pages/CompetitorAnalyzer';
import MultiLanguage from './pages/MultiLanguage';
import ContentVariations from './pages/ContentVariations';
import BrandVoicePresets from './pages/BrandVoicePresets';
import ExportOptions from './pages/ExportOptions';
import ContentRepurposing from './pages/ContentRepurposing';
import ContentHistory from './pages/ContentHistory';
import WelcomeModal from './components/onboarding/WelcomeModal';
import TourGuide from './components/onboarding/TourGuide';
import HelpButton from './components/onboarding/HelpButton';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <OnboardingProvider>
          <WelcomeModal />
          <TourGuide />
          <HelpButton />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<GenerateContent />} />
              <Route path="calendar" element={<ContentCalendar />} />
              <Route path="templates" element={<TemplatesLibrary />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
              <Route path="trends" element={<TrendingHashtags />} />
              <Route path="competitor" element={<CompetitorAnalyzer />} />
              <Route path="languages" element={<MultiLanguage />} />
              <Route path="variations" element={<ContentVariations />} />
              <Route path="brand-voice" element={<BrandVoicePresets />} />
              <Route path="export" element={<ExportOptions />} />
              <Route path="repurpose" element={<ContentRepurposing />} />
              <Route path="history" element={<ContentHistory />} />
            </Route>
          </Routes>
        </OnboardingProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
