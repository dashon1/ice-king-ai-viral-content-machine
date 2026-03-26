// LocalStorage utilities for Ice King AI

export interface SavedTemplate {
  id: string;
  name: string;
  content: string;
  platform: string;
  createdAt: string;
  tags: string[];
}

export interface ContentHistoryItem {
  id: string;
  inputs: {
    niche: string;
    targetAudience: string;
    tone: string;
    mainGoal: string;
  };
  generatedAt: string;
  platforms: string[];
}

export interface AnalyticsEntry {
  id: string;
  hookText: string;
  platform: string;
  likes: number;
  shares: number;
  comments: number;
  clicks: number;
  date: string;
}

export interface ScheduledContent {
  id: string;
  title: string;
  content: string;
  platform: string;
  scheduledDate: string;
  scheduledTime: string;
  status: 'scheduled' | 'posted' | 'draft';
}

export interface BrandVoicePreset {
  id: string;
  name: string;
  tone: string;
  personality: string;
  keywords: string[];
  avoidWords: string[];
}

const STORAGE_KEYS = {
  TEMPLATES: 'ice-king-templates',
  HISTORY: 'ice-king-history',
  ANALYTICS: 'ice-king-analytics',
  SCHEDULED: 'ice-king-scheduled',
  BRAND_VOICES: 'ice-king-brand-voices',
};

function getItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// Templates
export const getTemplates = (): SavedTemplate[] => getItem(STORAGE_KEYS.TEMPLATES, []);
export const saveTemplate = (template: SavedTemplate) => {
  const templates = getTemplates();
  templates.unshift(template);
  setItem(STORAGE_KEYS.TEMPLATES, templates);
};
export const deleteTemplate = (id: string) => {
  const templates = getTemplates().filter(t => t.id !== id);
  setItem(STORAGE_KEYS.TEMPLATES, templates);
};

// History
export const getHistory = (): ContentHistoryItem[] => getItem(STORAGE_KEYS.HISTORY, []);
export const addToHistory = (item: ContentHistoryItem) => {
  const history = getHistory();
  history.unshift(item);
  if (history.length > 50) history.pop();
  setItem(STORAGE_KEYS.HISTORY, history);
};
export const clearHistory = () => setItem(STORAGE_KEYS.HISTORY, []);

// Analytics
export const getAnalytics = (): AnalyticsEntry[] => getItem(STORAGE_KEYS.ANALYTICS, []);
export const addAnalyticsEntry = (entry: AnalyticsEntry) => {
  const analytics = getAnalytics();
  analytics.unshift(entry);
  setItem(STORAGE_KEYS.ANALYTICS, analytics);
};
export const updateAnalyticsEntry = (id: string, updates: Partial<AnalyticsEntry>) => {
  const analytics = getAnalytics().map(e => e.id === id ? { ...e, ...updates } : e);
  setItem(STORAGE_KEYS.ANALYTICS, analytics);
};
export const deleteAnalyticsEntry = (id: string) => {
  const analytics = getAnalytics().filter(e => e.id !== id);
  setItem(STORAGE_KEYS.ANALYTICS, analytics);
};

// Scheduled Content
export const getScheduledContent = (): ScheduledContent[] => getItem(STORAGE_KEYS.SCHEDULED, []);
export const addScheduledContent = (content: ScheduledContent) => {
  const scheduled = getScheduledContent();
  scheduled.push(content);
  setItem(STORAGE_KEYS.SCHEDULED, scheduled);
};
export const updateScheduledContent = (id: string, updates: Partial<ScheduledContent>) => {
  const scheduled = getScheduledContent().map(s => s.id === id ? { ...s, ...updates } : s);
  setItem(STORAGE_KEYS.SCHEDULED, scheduled);
};
export const deleteScheduledContent = (id: string) => {
  const scheduled = getScheduledContent().filter(s => s.id !== id);
  setItem(STORAGE_KEYS.SCHEDULED, scheduled);
};

// Brand Voices
export const getBrandVoices = (): BrandVoicePreset[] => getItem(STORAGE_KEYS.BRAND_VOICES, []);
export const saveBrandVoice = (voice: BrandVoicePreset) => {
  const voices = getBrandVoices();
  const existingIndex = voices.findIndex(v => v.id === voice.id);
  if (existingIndex >= 0) {
    voices[existingIndex] = voice;
  } else {
    voices.push(voice);
  }
  setItem(STORAGE_KEYS.BRAND_VOICES, voices);
};
export const deleteBrandVoice = (id: string) => {
  const voices = getBrandVoices().filter(v => v.id !== id);
  setItem(STORAGE_KEYS.BRAND_VOICES, voices);
};

// Generate unique ID
export const generateId = (): string => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
