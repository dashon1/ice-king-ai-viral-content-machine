import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Clock, Trash2, Edit2, Check, X } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { getScheduledContent, addScheduledContent, updateScheduledContent, deleteScheduledContent, generateId, ScheduledContent } from '../utils/storage';

const OPTIMAL_TIMES: Record<string, { time: string; reason: string }[]> = {
  pinterest: [
    { time: '20:00', reason: 'Evening browsing peak' },
    { time: '14:00', reason: 'Lunch break engagement' },
  ],
  instagram: [
    { time: '11:00', reason: 'Mid-morning scroll' },
    { time: '19:00', reason: 'Post-work relaxation' },
  ],
  twitter: [
    { time: '09:00', reason: 'Morning news check' },
    { time: '12:00', reason: 'Lunch hour trending' },
  ],
  youtube: [
    { time: '15:00', reason: 'Afternoon entertainment' },
    { time: '21:00', reason: 'Prime time viewing' },
  ],
};

const ContentCalendar: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [scheduled, setScheduled] = useState<ScheduledContent[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    platform: 'instagram',
    scheduledTime: '12:00',
  });

  useEffect(() => {
    setScheduled(getScheduledContent());
  }, []);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEventsForDay = (date: Date) => {
    return scheduled.filter(s => isSameDay(new Date(s.scheduledDate), date));
  };

  const handleAddContent = () => {
    if (!selectedDate || !formData.title) return;
    
    const newContent: ScheduledContent = {
      id: generateId(),
      title: formData.title,
      content: formData.content,
      platform: formData.platform,
      scheduledDate: format(selectedDate, 'yyyy-MM-dd'),
      scheduledTime: formData.scheduledTime,
      status: 'scheduled',
    };
    
    addScheduledContent(newContent);
    setScheduled(getScheduledContent());
    setShowAddModal(false);
    setFormData({ title: '', content: '', platform: 'instagram', scheduledTime: '12:00' });
  };

  const handleDelete = (id: string) => {
    deleteScheduledContent(id);
    setScheduled(getScheduledContent());
  };

  const handleStatusChange = (id: string, status: 'scheduled' | 'posted' | 'draft') => {
    updateScheduledContent(id, { status });
    setScheduled(getScheduledContent());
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
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Content Calendar</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="px-4 py-2 bg-slate-700 rounded-lg text-white hover:bg-slate-600 transition-colors"
            >
              Previous
            </button>
            <h2 className="text-xl font-semibold text-white">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="px-4 py-2 bg-slate-700 rounded-lg text-white hover:bg-slate-600 transition-colors"
            >
              Next
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-blue-200 text-sm font-medium py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: days[0].getDay() }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {days.map(day => {
              const events = getEventsForDay(day);
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              
              return (
                <button
                  key={day.toISOString()}
                  onClick={() => {
                    setSelectedDate(day);
                    setShowAddModal(true);
                  }}
                  className={`
                    aspect-square p-1 rounded-lg transition-all relative
                    ${isToday ? 'bg-yellow-400/20 border border-yellow-400' : ''}
                    ${isSelected ? 'bg-cyan-400/20 border border-cyan-400' : ''}
                    ${!isToday && !isSelected ? 'hover:bg-slate-700' : ''}
                  `}
                >
                  <span className={`text-sm ${isToday ? 'text-yellow-400 font-bold' : 'text-white'}`}>
                    {format(day, 'd')}
                  </span>
                  {events.length > 0 && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                      {events.slice(0, 3).map((event, i) => (
                        <div key={i} className={`w-1.5 h-1.5 rounded-full ${getPlatformColor(event.platform)}`} />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optimal Posting Times */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            Optimal Posting Times
          </h3>
          
          <div className="space-y-4">
            {Object.entries(OPTIMAL_TIMES).map(([platform, times]) => (
              <div key={platform} className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${getPlatformColor(platform)}`} />
                  <span className="text-white font-medium capitalize">{platform}</span>
                </div>
                {times.map((t, i) => (
                  <div key={i} className="text-sm text-blue-200 ml-5">
                    <span className="text-yellow-400">{t.time}</span> - {t.reason}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scheduled Content List */}
      <div className="mt-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Upcoming Content</h3>
        
        {scheduled.length === 0 ? (
          <p className="text-blue-200 text-center py-8">No content scheduled yet. Click on a date to add content.</p>
        ) : (
          <div className="space-y-3">
            {scheduled.sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()).map(item => (
              <div key={item.id} className="flex items-center justify-between bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getPlatformColor(item.platform)}`} />
                  <div>
                    <p className="text-white font-medium">{item.title}</p>
                    <p className="text-sm text-blue-200">
                      {format(new Date(item.scheduledDate), 'MMM d, yyyy')} at {item.scheduledTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value as any)}
                    className={`text-xs px-2 py-1 rounded-full border-0 ${
                      item.status === 'posted' ? 'bg-green-500/20 text-green-400' :
                      item.status === 'draft' ? 'bg-gray-500/20 text-gray-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    <option value="scheduled">Scheduled</option>
                    <option value="posted">Posted</option>
                    <option value="draft">Draft</option>
                  </select>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Content Modal */}
      {showAddModal && selectedDate && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-white mb-4">
              Schedule Content for {format(selectedDate, 'MMMM d, yyyy')}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-blue-200 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                  placeholder="Content title..."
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
                <label className="block text-sm text-blue-200 mb-1">Time</label>
                <input
                  type="time"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm text-blue-200 mb-1">Content Notes</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white h-24"
                  placeholder="Content notes or draft..."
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
                onClick={handleAddContent}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg"
              >
                Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentCalendar;
