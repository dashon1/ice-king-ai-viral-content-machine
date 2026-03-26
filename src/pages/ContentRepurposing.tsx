import React, { useState } from 'react';
import { RefreshCw, Copy, Check, ArrowRight } from 'lucide-react';

const PLATFORM_LIMITS: Record<string, { chars: number; description: string }> = {
  twitter: { chars: 280, description: 'Short, punchy, hashtag-friendly' },
  instagram: { chars: 2200, description: 'Visual storytelling with hashtags' },
  linkedin: { chars: 3000, description: 'Professional, thought leadership' },
  pinterest: { chars: 500, description: 'Descriptive, keyword-rich' },
  youtube: { chars: 5000, description: 'Detailed, SEO-optimized' },
  tiktok: { chars: 150, description: 'Catchy, trend-focused' },
};

const ContentRepurposing: React.FC = () => {
  const [originalContent, setOriginalContent] = useState('');
  const [repurposedContent, setRepurposedContent] = useState<Record<string, string>>({});
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null);

  const repurposeContent = () => {
    if (!originalContent.trim()) return;

    const content = originalContent.trim();
    const sentences = content.split(/[.!?]+/).filter(s => s.trim());
    const firstSentence = sentences[0]?.trim() || content.substring(0, 100);
    const keyPoints = sentences.slice(0, 3).map(s => s.trim());

    setRepurposedContent({
      twitter: truncate(`${firstSentence}... [Thread below] #viral #trending`, 280),
      instagram: `${firstSentence}

${keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}

Save this post and share with someone who needs to see this!

#content #viral #tips #growth #motivation #success`,
      linkedin: `I've been thinking about this a lot lately...

${content}

What are your thoughts? Let me know in the comments.

#leadership #growth #professional`,
      pinterest: truncate(`${firstSentence} | Click to learn more about how this can transform your strategy.`, 500),
      youtube: `[Video Title]: ${firstSentence}

[Description]:
${content}

In this video, you'll learn:
${keyPoints.map((p, i) => `- ${p}`).join('\n')}

Don't forget to like, subscribe, and hit the bell!

#youtube #tutorial #tips`,
      tiktok: truncate(`${firstSentence.split(' ').slice(0, 10).join(' ')}... #fyp #viral #foryou`, 150),
    });
  };

  const truncate = (text: string, limit: number) => {
    if (text.length <= limit) return text;
    return text.substring(0, limit - 3) + '...';
  };

  const handleCopy = async (platform: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedPlatform(platform);
    setTimeout(() => setCopiedPlatform(null), 2000);
  };

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      twitter: 'text-blue-400 border-blue-400',
      instagram: 'text-purple-400 border-purple-400',
      linkedin: 'text-blue-500 border-blue-500',
      pinterest: 'text-red-500 border-red-500',
      youtube: 'text-red-400 border-red-400',
      tiktok: 'text-pink-400 border-pink-400',
    };
    return colors[platform] || 'text-gray-400 border-gray-400';
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <RefreshCw className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Content Repurposing</h1>
      </div>

      <p className="text-blue-200 mb-6">Transform one piece of content into optimized versions for all platforms.</p>

      {/* Input Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 mb-6">
        <label className="block text-white font-medium mb-2">Original Content</label>
        <textarea
          value={originalContent}
          onChange={(e) => setOriginalContent(e.target.value)}
          placeholder="Paste your original content here (blog post, article, long-form content)..."
          className="w-full h-40 bg-slate-900/70 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
        />
        <div className="flex justify-between items-center mt-4">
          <p className="text-blue-200 text-sm">{originalContent.length} characters</p>
          <button
            onClick={repurposeContent}
            disabled={!originalContent.trim()}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:from-yellow-300 hover:to-orange-400 transition-all"
          >
            <RefreshCw className="w-5 h-5" />
            Repurpose Content
          </button>
        </div>
      </div>

      {/* Output Section */}
      {Object.keys(repurposedContent).length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(repurposedContent).map(([platform, content]) => (
            <div 
              key={platform} 
              className={`bg-slate-800/50 backdrop-blur-sm border rounded-2xl p-5 ${getPlatformColor(platform)}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-white font-semibold capitalize">{platform}</h3>
                  <p className="text-blue-200 text-xs">{PLATFORM_LIMITS[platform]?.description}</p>
                </div>
                <button
                  onClick={() => handleCopy(platform, content)}
                  className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                >
                  {copiedPlatform === platform ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-white" />
                  )}
                </button>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-3 max-h-48 overflow-y-auto custom-scrollbar">
                <p className="text-white text-sm whitespace-pre-wrap">{content}</p>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className={`text-xs ${content.length > (PLATFORM_LIMITS[platform]?.chars || 1000) ? 'text-red-400' : 'text-green-400'}`}>
                  {content.length}/{PLATFORM_LIMITS[platform]?.chars || '---'} chars
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContentRepurposing;
