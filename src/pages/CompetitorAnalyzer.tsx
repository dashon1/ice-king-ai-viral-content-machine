import React, { useState } from 'react';
import { Users, Search, TrendingUp, Clock, Hash, Target, Lightbulb, AlertCircle } from 'lucide-react';

interface AnalysisResult {
  profileUrl: string;
  platform: string;
  patterns: {
    postingFrequency: string;
    bestPostingTimes: string[];
    contentTypes: { type: string; percentage: number }[];
    topHashtags: string[];
    engagementPatterns: string;
    hookStyles: string[];
  };
  recommendations: string[];
}

const CompetitorAnalyzer: React.FC = () => {
  const [profileUrl, setProfileUrl] = useState('');
  const [platform, setPlatform] = useState('instagram');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeCompetitor = () => {
    if (!profileUrl) return;
    
    setIsAnalyzing(true);
    
    // Simulated analysis with realistic data patterns
    setTimeout(() => {
      const mockResult: AnalysisResult = {
        profileUrl,
        platform,
        patterns: {
          postingFrequency: platform === 'twitter' ? '5-8 times daily' : '1-2 times daily',
          bestPostingTimes: ['9:00 AM', '12:00 PM', '6:00 PM', '9:00 PM'],
          contentTypes: [
            { type: 'Educational', percentage: 40 },
            { type: 'Behind-the-scenes', percentage: 25 },
            { type: 'Promotional', percentage: 20 },
            { type: 'Engagement Posts', percentage: 15 },
          ],
          topHashtags: [
            '#contentcreator', '#growthmindset', '#entrepreneur',
            '#socialmediatips', '#motivation', '#success'
          ],
          engagementPatterns: 'Highest engagement on carousel posts and video content. Questions in captions drive 3x more comments.',
          hookStyles: [
            'Problem-agitation hooks ("Are you making this mistake?")',
            'Curiosity gaps ("The secret that changed everything")',
            'Bold statements ("Stop doing X immediately")',
            'Relatable content ("POV: When you finally...")',
          ],
        },
        recommendations: [
          'Increase posting frequency to match competitor (currently posting less)',
          'Incorporate more video content - competitor gets 2x engagement on videos',
          'Use question-based hooks more frequently to drive comments',
          'Post during their off-hours to capture audience attention',
          'Create carousel posts summarizing competitor\'s top-performing topics',
          'Engage with their audience through thoughtful comments',
        ],
      };
      
      setResult(mockResult);
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Users className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Competitor Analyzer</h1>
      </div>

      {/* Input Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm text-blue-200 mb-2">Competitor Profile URL or Username</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
                placeholder="@username or https://instagram.com/username"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400"
              />
            </div>
          </div>
          
          <div className="w-full md:w-48">
            <label className="block text-sm text-blue-200 mb-2">Platform</label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white"
            >
              <option value="instagram">Instagram</option>
              <option value="twitter">Twitter/X</option>
              <option value="youtube">YouTube</option>
              <option value="pinterest">Pinterest</option>
              <option value="tiktok">TikTok</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={analyzeCompetitor}
              disabled={!profileUrl || isAnalyzing}
              className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg disabled:opacity-50 golden-glow-button"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Patterns'}
            </button>
          </div>
        </div>
        
        <div className="mt-4 flex items-start gap-2 text-sm text-blue-200">
          <AlertCircle className="w-4 h-4 mt-0.5 text-yellow-400" />
          <p>This tool analyzes public patterns and content strategies. Enter a competitor's profile to get actionable insights.</p>
        </div>
      </div>

      {/* Loading State */}
      {isAnalyzing && (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-12 text-center">
          <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Analyzing competitor patterns...</p>
          <p className="text-blue-200 text-sm mt-2">Examining posting frequency, content types, and engagement strategies</p>
        </div>
      )}

      {/* Results */}
      {result && !isAnalyzing && (
        <div className="space-y-6">
          {/* Patterns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Posting Frequency */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-cyan-400" />
                <h3 className="text-white font-semibold">Posting Frequency</h3>
              </div>
              <p className="text-2xl font-bold text-yellow-400 mb-2">{result.patterns.postingFrequency}</p>
              <p className="text-sm text-blue-200">Best times:</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {result.patterns.bestPostingTimes.map((time, i) => (
                  <span key={i} className="text-xs bg-slate-700 text-white px-2 py-1 rounded-full">{time}</span>
                ))}
              </div>
            </div>

            {/* Content Types */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-purple-400" />
                <h3 className="text-white font-semibold">Content Mix</h3>
              </div>
              <div className="space-y-2">
                {result.patterns.contentTypes.map((ct, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-blue-200">{ct.type}</span>
                      <span className="text-white">{ct.percentage}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                        style={{ width: `${ct.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Hashtags */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Hash className="w-5 h-5 text-green-400" />
                <h3 className="text-white font-semibold">Top Hashtags</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.patterns.topHashtags.map((tag, i) => (
                  <span key={i} className="text-sm bg-green-500/20 text-green-400 px-2 py-1 rounded-full border border-green-500/30">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Hook Styles */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-orange-400" />
              <h3 className="text-white font-semibold">Hook Styles They Use</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {result.patterns.hookStyles.map((hook, i) => (
                <div key={i} className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                  <p className="text-white">{hook}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Engagement Patterns */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <h3 className="text-white font-semibold">Engagement Patterns</h3>
            </div>
            <p className="text-blue-200">{result.patterns.engagementPatterns}</p>
          </div>

          {/* Recommendations */}
          <div className="bg-gradient-to-r from-yellow-400/10 to-orange-500/10 border border-yellow-400/30 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              <h3 className="text-white font-semibold">Recommendations for You</h3>
            </div>
            <div className="space-y-3">
              {result.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 flex-shrink-0 bg-yellow-400 text-slate-900 rounded-full flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <p className="text-blue-200">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompetitorAnalyzer;
