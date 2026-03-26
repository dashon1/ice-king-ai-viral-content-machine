import React, { useState } from 'react';
import { Shuffle, Copy, Check, Wand2, RefreshCw } from 'lucide-react';

const VARIATION_STYLES = [
  { id: 'question', name: 'Question Hook', prefix: 'What if ' },
  { id: 'statement', name: 'Bold Statement', prefix: '' },
  { id: 'story', name: 'Story Starter', prefix: 'I used to think ' },
  { id: 'statistic', name: 'Statistic Lead', prefix: '90% of people ' },
  { id: 'challenge', name: 'Challenge', prefix: 'Stop ' },
  { id: 'curiosity', name: 'Curiosity Gap', prefix: 'The surprising truth about ' },
  { id: 'pov', name: 'POV Format', prefix: 'POV: ' },
  { id: 'hot_take', name: 'Hot Take', prefix: 'Unpopular opinion: ' },
  { id: 'listicle', name: 'Listicle', prefix: '5 reasons why ' },
  { id: 'secret', name: 'Secret Reveal', prefix: 'The secret to ' },
];

const ContentVariations: React.FC = () => {
  const [originalContent, setOriginalContent] = useState('');
  const [variations, setVariations] = useState<{ id: string; style: string; text: string }[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [variationCount, setVariationCount] = useState(5);

  const generateVariations = () => {
    if (!originalContent) return;
    
    setIsGenerating(true);
    
    setTimeout(() => {
      const newVariations = VARIATION_STYLES.slice(0, variationCount).map((style, index) => {
        let text = originalContent;
        
        // Apply different transformation based on style
        switch (style.id) {
          case 'question':
            text = `What if ${originalContent.toLowerCase().replace(/\.$/, '')}?`;
            break;
          case 'statement':
            text = originalContent.toUpperCase().replace(/\.$/, '!');
            break;
          case 'story':
            text = `I used to think ${originalContent.toLowerCase()} until I discovered this...`;
            break;
          case 'statistic':
            text = `90% of people don't know this: ${originalContent}`;
            break;
          case 'challenge':
            text = `Stop scrolling. ${originalContent}`;
            break;
          case 'curiosity':
            text = `The surprising truth about ${originalContent.toLowerCase().replace(/\.$/, '')} that nobody talks about...`;
            break;
          case 'pov':
            text = `POV: You just learned that ${originalContent.toLowerCase()}`;
            break;
          case 'hot_take':
            text = `Unpopular opinion: ${originalContent}`;
            break;
          case 'listicle':
            text = `5 reasons why ${originalContent.toLowerCase().replace(/\.$/, '')}:`;
            break;
          case 'secret':
            text = `The secret to ${originalContent.toLowerCase().replace(/\.$/, '')} that experts don't share...`;
            break;
          default:
            text = originalContent;
        }
        
        return {
          id: `${style.id}-${index}`,
          style: style.name,
          text,
        };
      });
      
      setVariations(newVariations);
      setIsGenerating(false);
    }, 1500);
  };

  const regenerateOne = (index: number) => {
    const style = VARIATION_STYLES[index % VARIATION_STYLES.length];
    const alternatives = [
      `Here's the thing about ${originalContent.toLowerCase()}...`,
      `Nobody told me ${originalContent.toLowerCase()} until now.`,
      `This changed my perspective: ${originalContent}`,
      `Breaking: ${originalContent}`,
      `If you're not doing this, you're missing out: ${originalContent}`,
    ];
    
    const newText = alternatives[Math.floor(Math.random() * alternatives.length)];
    
    setVariations(prev => prev.map((v, i) => 
      i === index ? { ...v, text: newText } : v
    ));
  };

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copyAll = async () => {
    const allText = variations.map(v => `[${v.style}]\n${v.text}`).join('\n\n');
    await navigator.clipboard.writeText(allText);
    setCopiedId('all');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Shuffle className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Content Variations</h1>
      </div>

      {/* Input Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">Original Content</h3>
        <textarea
          value={originalContent}
          onChange={(e) => setOriginalContent(e.target.value)}
          placeholder="Enter your original hook or content piece to generate variations..."
          className="w-full h-32 bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 resize-none"
        />
        
        <div className="flex flex-col md:flex-row gap-4 mt-4">
          <div className="flex items-center gap-3">
            <label className="text-sm text-blue-200">Number of variations:</label>
            <select
              value={variationCount}
              onChange={(e) => setVariationCount(Number(e.target.value))}
              className="bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
            >
              {[5, 6, 7, 8, 9, 10].map(n => (
                <option key={n} value={n}>{n} variations</option>
              ))}
            </select>
          </div>
          
          <button
            onClick={generateVariations}
            disabled={!originalContent || isGenerating}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg disabled:opacity-50 golden-glow-button"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Variations
              </>
            )}
          </button>
        </div>
      </div>

      {/* Variations Grid */}
      {variations.length > 0 && (
        <>
          <div className="flex justify-end mb-4">
            <button
              onClick={copyAll}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white hover:bg-slate-700"
            >
              {copiedId === 'all' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {copiedId === 'all' ? 'Copied All!' : 'Copy All Variations'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {variations.map((variation, index) => (
              <div
                key={variation.id}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 golden-feature-card"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full border border-yellow-400/30">
                    {variation.style}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => regenerateOne(index)}
                      className="p-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                      title="Regenerate"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleCopy(variation.text, variation.id)}
                      className="p-1.5 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      {copiedId === variation.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <p className="text-white leading-relaxed">{variation.text}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Tips */}
      <div className="mt-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">A/B Testing Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-200">
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
            <p className="text-yellow-400 font-medium mb-2">Test One Variable</p>
            <p>Only change one element at a time to understand what works.</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
            <p className="text-yellow-400 font-medium mb-2">Same Time, Different Days</p>
            <p>Post variations at the same time on different days for fair comparison.</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
            <p className="text-yellow-400 font-medium mb-2">Track Everything</p>
            <p>Use the Analytics Dashboard to track which variations perform best.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentVariations;
