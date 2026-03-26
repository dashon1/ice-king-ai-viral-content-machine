import React, { useState, useEffect } from 'react';
import { BarChart3, Plus, Trash2, TrendingUp, Heart, Share2, MessageCircle, MousePointer } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { getAnalytics, addAnalyticsEntry, deleteAnalyticsEntry, generateId, AnalyticsEntry } from '../utils/storage';

const COLORS = ['#F59E0B', '#3B82F6', '#10B981', '#EC4899', '#8B5CF6'];

const AnalyticsDashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsEntry[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    hookText: '',
    platform: 'instagram',
    likes: 0,
    shares: 0,
    comments: 0,
    clicks: 0,
  });

  useEffect(() => {
    setAnalytics(getAnalytics());
  }, []);

  const handleAdd = () => {
    if (!formData.hookText) return;
    
    const entry: AnalyticsEntry = {
      id: generateId(),
      hookText: formData.hookText,
      platform: formData.platform,
      likes: formData.likes,
      shares: formData.shares,
      comments: formData.comments,
      clicks: formData.clicks,
      date: new Date().toISOString(),
    };
    
    addAnalyticsEntry(entry);
    setAnalytics(getAnalytics());
    setShowAddModal(false);
    setFormData({ hookText: '', platform: 'instagram', likes: 0, shares: 0, comments: 0, clicks: 0 });
  };

  const handleDelete = (id: string) => {
    deleteAnalyticsEntry(id);
    setAnalytics(getAnalytics());
  };

  // Calculate stats
  const totalLikes = analytics.reduce((sum, a) => sum + a.likes, 0);
  const totalShares = analytics.reduce((sum, a) => sum + a.shares, 0);
  const totalComments = analytics.reduce((sum, a) => sum + a.comments, 0);
  const totalClicks = analytics.reduce((sum, a) => sum + a.clicks, 0);

  // Platform breakdown
  const platformData = Object.entries(
    analytics.reduce((acc, a) => {
      acc[a.platform] = (acc[a.platform] || 0) + a.likes + a.shares + a.comments;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }));

  // Top performers
  const topPerformers = [...analytics]
    .sort((a, b) => (b.likes + b.shares + b.comments) - (a.likes + a.shares + a.comments))
    .slice(0, 5);

  // Engagement over time
  const timeData = analytics.slice(0, 10).reverse().map((a, i) => ({
    name: `Post ${i + 1}`,
    engagement: a.likes + a.shares + a.comments,
    clicks: a.clicks,
  }));

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-yellow-400 golden-icon-glow" />
          <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Analytics Dashboard</h1>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg golden-glow-button"
        >
          <Plus className="w-5 h-5" />
          Add Entry
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Likes', value: totalLikes, icon: Heart, color: 'text-red-400' },
          { label: 'Total Shares', value: totalShares, icon: Share2, color: 'text-blue-400' },
          { label: 'Total Comments', value: totalComments, icon: MessageCircle, color: 'text-green-400' },
          { label: 'Total Clicks', value: totalClicks, icon: MousePointer, color: 'text-purple-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Icon className={`w-8 h-8 ${color}`} />
              <div>
                <p className="text-2xl font-bold text-white">{value.toLocaleString()}</p>
                <p className="text-sm text-blue-200">{label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Engagement Over Time */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Engagement Trend</h3>
          {timeData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #475569' }}
                  labelStyle={{ color: '#F1F5F9' }}
                />
                <Line type="monotone" dataKey="engagement" stroke="#F59E0B" strokeWidth={2} />
                <Line type="monotone" dataKey="clicks" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-slate-400">
              No data yet. Add analytics entries to see trends.
            </div>
          )}
        </div>

        {/* Platform Breakdown */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Platform Breakdown</h3>
          {platformData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {platformData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #475569' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-slate-400">
              No platform data available.
            </div>
          )}
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-400" />
          Top Performing Content
        </h3>
        
        {topPerformers.length === 0 ? (
          <p className="text-blue-200 text-center py-8">No analytics data yet. Track your content performance by adding entries.</p>
        ) : (
          <div className="space-y-3">
            {topPerformers.map((entry, index) => (
              <div key={entry.id} className="flex items-center gap-4 bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                <span className="text-2xl font-bold text-yellow-400">#{index + 1}</span>
                <div className="flex-1">
                  <p className="text-white font-medium line-clamp-1">{entry.hookText}</p>
                  <div className="flex gap-4 mt-1 text-sm text-blue-200">
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {entry.likes}</span>
                    <span className="flex items-center gap-1"><Share2 className="w-3 h-3" /> {entry.shares}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {entry.comments}</span>
                  </div>
                </div>
                <button onClick={() => handleDelete(entry.id)} className="p-1 text-red-400 hover:text-red-300">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-white mb-4">Track Content Performance</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-blue-200 mb-1">Hook / Content Text</label>
                <textarea
                  value={formData.hookText}
                  onChange={(e) => setFormData({ ...formData, hookText: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white h-20"
                  placeholder="The hook or content you're tracking..."
                />
              </div>
              
              <div>
                <label className="block text-sm text-blue-200 mb-1">Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                >
                  <option value="pinterest">Pinterest</option>
                  <option value="instagram">Instagram</option>
                  <option value="twitter">Twitter</option>
                  <option value="youtube">YouTube</option>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {['likes', 'shares', 'comments', 'clicks'].map((field) => (
                  <div key={field}>
                    <label className="block text-sm text-blue-200 mb-1 capitalize">{field}</label>
                    <input
                      type="number"
                      value={formData[field as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field]: parseInt(e.target.value) || 0 })}
                      className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                      min="0"
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg"
              >
                Add Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsDashboard;
