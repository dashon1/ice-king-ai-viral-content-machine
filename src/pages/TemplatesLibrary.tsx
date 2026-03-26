import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Trash2, Copy, Check, Tag, Search } from 'lucide-react';
import { getTemplates, saveTemplate, deleteTemplate, generateId, SavedTemplate } from '../utils/storage';

const TemplatesLibrary: React.FC = () => {
  const [templates, setTemplates] = useState<SavedTemplate[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    content: '',
    platform: 'instagram',
    tags: '',
  });

  useEffect(() => {
    setTemplates(getTemplates());
  }, []);

  const handleSave = () => {
    if (!formData.name || !formData.content) return;
    
    const template: SavedTemplate = {
      id: generateId(),
      name: formData.name,
      content: formData.content,
      platform: formData.platform,
      createdAt: new Date().toISOString(),
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
    };
    
    saveTemplate(template);
    setTemplates(getTemplates());
    setShowAddModal(false);
    setFormData({ name: '', content: '', platform: 'instagram', tags: '' });
  };

  const handleDelete = (id: string) => {
    deleteTemplate(id);
    setTemplates(getTemplates());
  };

  const handleCopy = async (content: string, id: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPlatform = filterPlatform === 'all' || t.platform === filterPlatform;
    return matchesSearch && matchesPlatform;
  });

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      pinterest: 'bg-red-500/20 text-red-400 border-red-500/30',
      instagram: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      twitter: 'bg-blue-400/20 text-blue-400 border-blue-400/30',
      youtube: 'bg-red-600/20 text-red-500 border-red-500/30',
    };
    return colors[platform] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-yellow-400 golden-icon-glow" />
          <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Templates Library</h1>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg golden-glow-button"
        >
          <Plus className="w-5 h-5" />
          Add Template
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search templates..."
            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400"
          />
        </div>
        <select
          value={filterPlatform}
          onChange={(e) => setFilterPlatform(e.target.value)}
          className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
        >
          <option value="all">All Platforms</option>
          <option value="pinterest">Pinterest</option>
          <option value="instagram">Instagram</option>
          <option value="twitter">Twitter</option>
          <option value="youtube">YouTube</option>
        </select>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-12 text-center">
          <BookOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-blue-200 text-lg">No templates found</p>
          <p className="text-slate-400 text-sm mt-2">
            {templates.length === 0 ? 'Save successful content as templates for quick reuse' : 'Try adjusting your search or filters'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map(template => (
            <div key={template.id} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 golden-feature-card">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-semibold truncate flex-1">{template.name}</h3>
                <span className={`text-xs px-2 py-1 rounded-full border ${getPlatformColor(template.platform)}`}>
                  {template.platform}
                </span>
              </div>
              
              <p className="text-blue-200 text-sm line-clamp-3 mb-3">{template.content}</p>
              
              {template.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {template.tags.map((tag, i) => (
                    <span key={i} className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                <span className="text-xs text-slate-400">
                  {new Date(template.createdAt).toLocaleDateString()}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(template.content, template.id)}
                    className="p-1.5 text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    {copiedId === template.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(template.id)}
                    className="p-1.5 text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 w-full max-w-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Save New Template</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-blue-200 mb-1">Template Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                  placeholder="e.g., High-converting hook for fitness"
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
              
              <div>
                <label className="block text-sm text-blue-200 mb-1">Content</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white h-32"
                  placeholder="Paste your successful content here..."
                />
              </div>
              
              <div>
                <label className="block text-sm text-blue-200 mb-1">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                  placeholder="e.g., fitness, hooks, viral"
                />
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
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg"
              >
                Save Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplatesLibrary;
