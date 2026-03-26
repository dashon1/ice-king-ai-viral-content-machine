import React, { useState, useEffect } from 'react';
import { History, Trash2, RefreshCw, Clock } from 'lucide-react';
import { getHistory, clearHistory, ContentHistoryItem } from '../utils/storage';
import { format } from 'date-fns';

const ContentHistory: React.FC = () => {
  const [history, setHistory] = useState<ContentHistoryItem[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      clearHistory();
      setHistory([]);
    }
  };

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      pinterest: 'bg-red-500',
      instagram: 'bg-purple-500',
      twitter: 'bg-blue-400',
      youtube: 'bg-red-600',
    };
    return colors[platform] || 'bg-gray-500';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <History className="w-8 h-8 text-yellow-400 golden-icon-glow" />
          <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Content History</h1>
        </div>
        {history.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      <p className="text-blue-200 mb-6">View your previously generated content. History is saved locally.</p>

      {history.length === 0 ? (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-12 text-center">
          <Clock className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-white text-lg font-medium mb-2">No history yet</p>
          <p className="text-blue-200">Generate some content and it will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map(item => (
            <div key={item.id} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold text-lg">{item.inputs.niche}</h3>
                  <p className="text-blue-200 text-sm">
                    {format(new Date(item.generatedAt), 'MMMM d, yyyy h:mm a')}
                  </p>
                </div>
                <div className="flex gap-1">
                  {item.platforms.map(platform => (
                    <div 
                      key={platform} 
                      className={`w-3 h-3 rounded-full ${getPlatformColor(platform)}`}
                      title={platform}
                    />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-blue-200 text-xs mb-1">Target Audience</p>
                  <p className="text-white">{item.inputs.targetAudience}</p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-blue-200 text-xs mb-1">Tone</p>
                  <p className="text-white">{item.inputs.tone}</p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-blue-200 text-xs mb-1">Goal</p>
                  <p className="text-white">{item.inputs.mainGoal}</p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-blue-200 text-xs mb-1">Platforms</p>
                  <p className="text-white">{item.platforms.length} platforms</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContentHistory;
