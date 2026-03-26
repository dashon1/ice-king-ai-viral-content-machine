import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import InputForm from '../components/InputForm';
import ResultsView from '../components/ResultsView';
import { ContentInputs, ContentResults, generateContentPackage } from '../services/contentGenerator';
import { addToHistory, generateId } from '../utils/storage';

const GenerateContent: React.FC = () => {
  const [appState, setAppState] = useState<'form' | 'loading' | 'results'>('form');
  const [results, setResults] = useState<ContentResults | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (inputs: ContentInputs) => {
    setIsLoading(true);
    setAppState('loading');
    
    setTimeout(() => {
      try {
        const generatedResults = generateContentPackage(inputs);
        setResults(generatedResults);
        
        // Save to history
        addToHistory({
          id: generateId(),
          inputs: {
            niche: inputs.niche,
            targetAudience: inputs.targetAudience,
            tone: inputs.tone,
            mainGoal: inputs.mainGoal,
          },
          generatedAt: new Date().toISOString(),
          platforms: ['pinterest', 'instagram', 'twitter', 'youtube'],
        });
        
        setAppState('results');
      } catch (error) {
        console.error('Content generation error:', error);
        setAppState('form');
      } finally {
        setIsLoading(false);
      }
    }, 2000);
  };

  const handleRegenerate = (platform: string) => {
    console.log(`Regenerating content for ${platform}`);
  };

  const handleBackToForm = () => {
    setAppState('form');
  };

  if (appState === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl px-8 py-6">
            <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
            <div>
              <p className="text-white text-lg font-semibold">Generating Viral Content...</p>
              <p className="text-blue-200 text-sm">Creating optimized content for all platforms</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (appState === 'results' && results) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 text-yellow-400 golden-icon-glow" />
            <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Generated Content</h1>
          </div>
          <button
            onClick={handleBackToForm}
            className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg hover:from-yellow-300 hover:to-orange-400 transition-all"
          >
            Generate New
          </button>
        </div>
        <ResultsView results={results} onRegenerate={handleRegenerate} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Zap className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Generate Viral Content</h1>
      </div>
      <InputForm onGenerate={handleGenerate} isLoading={isLoading} />
    </div>
  );
};

export default GenerateContent;
