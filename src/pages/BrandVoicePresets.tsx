import React, { useState, useEffect } from 'react';
import { Mic2, Plus, Trash2, Edit2, Check, Save } from 'lucide-react';
import { getBrandVoices, saveBrandVoice, deleteBrandVoice, generateId, BrandVoicePreset } from '../utils/storage';

const DEFAULT_PRESETS: BrandVoicePreset[] = [
  {
    id: 'default-professional',
    name: 'Corporate Professional',
    tone: 'Authoritative, data-driven, formal',
    personality: 'Expert in the field, thought leader, trusted advisor',
    keywords: ['innovative', 'strategic', 'results-driven', 'industry-leading'],
    avoidWords: ['slang', 'emojis', 'casual language', 'contractions'],
  },
  {
    id: 'default-friendly',
    name: 'Friendly Coach',
    tone: 'Warm, encouraging, supportive',
    personality: 'Your helpful friend who happens to be an expert',
    keywords: ['you got this', 'let me help', 'together', 'journey'],
    avoidWords: ['complicated jargon', 'negative language', 'pressure tactics'],
  },
  {
    id: 'default-edgy',
    name: 'Bold & Edgy',
    tone: 'Provocative, direct, unapologetic',
    personality: 'Disruptor who challenges the status quo',
    keywords: ['truth bomb', 'wake up', 'real talk', 'game changer'],
    avoidWords: ['maybe', 'perhaps', 'might', 'possibly'],
  },
];

const BrandVoicePresets: React.FC = () => {
  const [presets, setPresets] = useState<BrandVoicePreset[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<BrandVoicePreset, 'id'>>({
    name: '',
    tone: '',
    personality: '',
    keywords: [],
    avoidWords: [],
  });
  const [keywordInput, setKeywordInput] = useState('');
  const [avoidInput, setAvoidInput] = useState('');

  useEffect(() => {
    const saved = getBrandVoices();
    setPresets(saved.length > 0 ? saved : DEFAULT_PRESETS);
  }, []);

  const handleSave = () => {
    if (!formData.name || !formData.tone) return;
    
    const preset: BrandVoicePreset = {
      id: editingId || generateId(),
      ...formData,
    };
    
    saveBrandVoice(preset);
    setPresets(getBrandVoices());
    resetForm();
  };

  const resetForm = () => {
    setShowAddModal(false);
    setEditingId(null);
    setFormData({
      name: '',
      tone: '',
      personality: '',
      keywords: [],
      avoidWords: [],
    });
    setKeywordInput('');
    setAvoidInput('');
  };

  const handleEdit = (preset: BrandVoicePreset) => {
    setEditingId(preset.id);
    setFormData({
      name: preset.name,
      tone: preset.tone,
      personality: preset.personality,
      keywords: preset.keywords,
      avoidWords: preset.avoidWords,
    });
    setShowAddModal(true);
  };

  const handleDelete = (id: string) => {
    if (id.startsWith('default-')) {
      // For default presets, just remove from state
      setPresets(prev => prev.filter(p => p.id !== id));
    } else {
      deleteBrandVoice(id);
      setPresets(getBrandVoices());
    }
  };

  const addKeyword = () => {
    if (keywordInput.trim()) {
      setFormData(prev => ({
        ...prev,
        keywords: [...prev.keywords, keywordInput.trim()],
      }));
      setKeywordInput('');
    }
  };

  const addAvoidWord = () => {
    if (avoidInput.trim()) {
      setFormData(prev => ({
        ...prev,
        avoidWords: [...prev.avoidWords, avoidInput.trim()],
      }));
      setAvoidInput('');
    }
  };

  const removeKeyword = (index: number) => {
    setFormData(prev => ({
      ...prev,
      keywords: prev.keywords.filter((_, i) => i !== index),
    }));
  };

  const removeAvoidWord = (index: number) => {
    setFormData(prev => ({
      ...prev,
      avoidWords: prev.avoidWords.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Mic2 className="w-8 h-8 text-yellow-400 golden-icon-glow" />
          <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Brand Voice Presets</h1>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg golden-glow-button"
        >
          <Plus className="w-5 h-5" />
          Create Preset
        </button>
      </div>

      {/* Presets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {presets.map(preset => (
          <div
            key={preset.id}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 golden-feature-card"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">{preset.name}</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => handleEdit(preset)}
                  className="p-1.5 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(preset.id)}
                  className="p-1.5 text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-yellow-400 font-medium mb-1">Tone</p>
                <p className="text-blue-200">{preset.tone}</p>
              </div>
              
              <div>
                <p className="text-yellow-400 font-medium mb-1">Personality</p>
                <p className="text-blue-200">{preset.personality}</p>
              </div>
              
              {preset.keywords.length > 0 && (
                <div>
                  <p className="text-yellow-400 font-medium mb-1">Keywords to Use</p>
                  <div className="flex flex-wrap gap-1">
                    {preset.keywords.map((kw, i) => (
                      <span key={i} className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {preset.avoidWords.length > 0 && (
                <div>
                  <p className="text-yellow-400 font-medium mb-1">Words to Avoid</p>
                  <div className="flex flex-wrap gap-1">
                    {preset.avoidWords.map((aw, i) => (
                      <span key={i} className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
                        {aw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-semibold text-white mb-4">
              {editingId ? 'Edit Brand Voice' : 'Create Brand Voice'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-blue-200 mb-1">Preset Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                  placeholder="e.g., Luxury Brand Voice"
                />
              </div>
              
              <div>
                <label className="block text-sm text-blue-200 mb-1">Tone Description</label>
                <input
                  type="text"
                  value={formData.tone}
                  onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                  placeholder="e.g., Sophisticated, exclusive, refined"
                />
              </div>
              
              <div>
                <label className="block text-sm text-blue-200 mb-1">Personality</label>
                <textarea
                  value={formData.personality}
                  onChange={(e) => setFormData({ ...formData, personality: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white h-20"
                  placeholder="Describe the persona you want to project..."
                />
              </div>
              
              {/* Keywords */}
              <div>
                <label className="block text-sm text-blue-200 mb-1">Keywords to Use</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={keywordInput}
                    onChange={(e) => setKeywordInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                    className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                    placeholder="Add keyword..."
                  />
                  <button
                    onClick={addKeyword}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {formData.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full flex items-center gap-1"
                    >
                      {kw}
                      <button onClick={() => removeKeyword(i)} className="hover:text-white">x</button>
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Avoid Words */}
              <div>
                <label className="block text-sm text-blue-200 mb-1">Words to Avoid</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={avoidInput}
                    onChange={(e) => setAvoidInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAvoidWord())}
                    className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                    placeholder="Add word to avoid..."
                  />
                  <button
                    onClick={addAvoidWord}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {formData.avoidWords.map((aw, i) => (
                    <span
                      key={i}
                      className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full flex items-center gap-1"
                    >
                      {aw}
                      <button onClick={() => removeAvoidWord(i)} className="hover:text-white">x</button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={resetForm}
                className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg"
              >
                <Save className="w-4 h-4" />
                {editingId ? 'Update Preset' : 'Save Preset'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandVoicePresets;
