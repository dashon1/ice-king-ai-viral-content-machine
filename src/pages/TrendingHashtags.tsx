import React, { useState } from 'react';
import { TrendingUp, Copy, Check, RefreshCw, Filter } from 'lucide-react';

const TRENDING_DATA = {
  pinterest: [
    { tag: '#HomeDecor2025', posts: '2.5M', growth: '+45%', category: 'Home' },
    { tag: '#MinimalistLiving', posts: '1.8M', growth: '+32%', category: 'Lifestyle' },
    { tag: '#DIYProjects', posts: '3.2M', growth: '+28%', category: 'DIY' },
    { tag: '#OrganizationHacks', posts: '1.2M', growth: '+52%', category: 'Home' },
    { tag: '#PlantMom', posts: '980K', growth: '+38%', category: 'Lifestyle' },
    { tag: '#RecipeIdeas', posts: '4.1M', growth: '+22%', category: 'Food' },
    { tag: '#OutfitInspo', posts: '2.8M', growth: '+35%', category: 'Fashion' },
    { tag: '#TravelBucketList', posts: '1.5M', growth: '+41%', category: 'Travel' },
  ],
  instagram: [
    { tag: '#ReelsViral', posts: '15M', growth: '+65%', category: 'Content' },
    { tag: '#ContentCreator', posts: '22M', growth: '+48%', category: 'Creator' },
    { tag: '#SmallBusinessOwner', posts: '8.5M', growth: '+55%', category: 'Business' },
    { tag: '#Mindfulness', posts: '12M', growth: '+28%', category: 'Wellness' },
    { tag: '#FitnessJourney', posts: '18M', growth: '+32%', category: 'Fitness' },
    { tag: '#FoodieFinds', posts: '9.2M', growth: '+44%', category: 'Food' },
    { tag: '#OOTD', posts: '25M', growth: '+18%', category: 'Fashion' },
    { tag: '#WorkFromHome', posts: '6.8M', growth: '+38%', category: 'Lifestyle' },
  ],
  twitter: [
    { tag: '#AITools', posts: '850K', growth: '+120%', category: 'Tech' },
    { tag: '#Productivity', posts: '1.2M', growth: '+45%', category: 'Business' },
    { tag: '#Startup', posts: '2.1M', growth: '+35%', category: 'Business' },
    { tag: '#ThreadOfTheDay', posts: '680K', growth: '+88%', category: 'Content' },
    { tag: '#TechTwitter', posts: '1.8M', growth: '+52%', category: 'Tech' },
    { tag: '#BuildInPublic', posts: '450K', growth: '+95%', category: 'Business' },
    { tag: '#MarketingTips', posts: '920K', growth: '+42%', category: 'Marketing' },
    { tag: '#PersonalFinance', posts: '1.5M', growth: '+38%', category: 'Finance' },
  ],
  youtube: [
    { tag: '#Shorts', posts: '50M', growth: '+150%', category: 'Format' },
    { tag: '#Tutorial', posts: '35M', growth: '+28%', category: 'Education' },
    { tag: '#Vlog', posts: '28M', growth: '+22%', category: 'Lifestyle' },
    { tag: '#ProductReview', posts: '18M', growth: '+45%', category: 'Reviews' },
    { tag: '#MakeMoneyOnline', posts: '12M', growth: '+62%', category: 'Business' },
    { tag: '#ASMR', posts: '22M', growth: '+35%', category: 'Entertainment' },
    { tag: '#GamingContent', posts: '40M', growth: '+18%', category: 'Gaming' },
    { tag: '#LearnWithMe', posts: '8.5M', growth: '+75%', category: 'Education' },
  ],
};

const TrendingHashtags: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState<keyof typeof TRENDING_DATA>('instagram');
  const [copiedTag, setCopiedTag] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const handleCopy = async (tag: string) => {
    await navigator.clipboard.writeText(tag);
    setCopiedTag(tag);
    setTimeout(() => setCopiedTag(null), 2000);
  };

  const handleCopyAll = async () => {
    const tags = TRENDING_DATA[activePlatform]
      .filter(t => filterCategory === 'all' || t.category === filterCategory)
      .map(t => t.tag)
      .join(' ');
    await navigator.clipboard.writeText(tags);
    setCopiedTag('all');
    setTimeout(() => setCopiedTag(null), 2000);
  };

  const categories = [...new Set(TRENDING_DATA[activePlatform].map(t => t.category))];
  
  const filteredTags = TRENDING_DATA[activePlatform].filter(
    t => filterCategory === 'all' || t.category === filterCategory
  );

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      pinterest: 'from-red-500 to-pink-500',
      instagram: 'from-purple-500 to-pink-500',
      twitter: 'from-blue-400 to-blue-600',
      youtube: 'from-red-500 to-red-600',
    };
    return colors[platform] || 'from-gray-500 to-gray-600';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Trending Hashtags</h1>
      </div>

      {/* Platform Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(Object.keys(TRENDING_DATA) as Array<keyof typeof TRENDING_DATA>).map(platform => (
          <button
            key={platform}
            onClick={() => {
              setActivePlatform(platform);
              setFilterCategory('all');
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
              activePlatform === platform
                ? `bg-gradient-to-r ${getPlatformColor(platform)} text-white`
                : 'bg-slate-800 text-blue-200 hover:bg-slate-700'
            }`}
          >
            {platform}
          </button>
        ))}
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-slate-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <button
          onClick={handleCopyAll}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white hover:bg-slate-700"
        >
          {copiedTag === 'all' ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
          {copiedTag === 'all' ? 'Copied All!' : 'Copy All Hashtags'}
        </button>
      </div>

      {/* Trending Tags Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredTags.map((item, index) => (
          <div
            key={item.tag}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 golden-feature-card"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl font-bold text-yellow-400">#{index + 1}</span>
              <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full">
                {item.category}
              </span>
            </div>
            
            <p className="text-lg font-semibold text-white mb-2">{item.tag}</p>
            
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="text-blue-200">{item.posts} posts</span>
              <span className="text-green-400 font-medium">{item.growth}</span>
            </div>
            
            <button
              onClick={() => handleCopy(item.tag)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-700 rounded-lg text-white hover:bg-slate-600 transition-colors"
            >
              {copiedTag === item.tag ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div className="mt-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Hashtag Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-200">
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
            <p className="text-yellow-400 font-medium mb-2">Mix Popular & Niche</p>
            <p>Combine trending hashtags with niche-specific ones for best reach.</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
            <p className="text-yellow-400 font-medium mb-2">Platform Limits</p>
            <p>Instagram: 30 max, Twitter: 2-3 ideal, Pinterest: 5-10 recommended.</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
            <p className="text-yellow-400 font-medium mb-2">Stay Relevant</p>
            <p>Only use hashtags that genuinely relate to your content.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingHashtags;
