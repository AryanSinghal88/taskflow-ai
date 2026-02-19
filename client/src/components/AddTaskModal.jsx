import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { aiAPI } from '../services/api';

function AddTaskModal({ isOpen, onClose }) {
  const { createTask } = useTaskContext();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'other',
    dueDate: '',
    tags: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAISuggest = async () => {
    if (!formData.title.trim()) {
      alert('Please enter a task title first');
      return;
    }

    try {
      setAiLoading(true);
      setAiSuggestion(null);

      const response = await aiAPI.getTaskSuggestions(formData.title);
      const suggestion = response.data;

      setFormData(prev => ({
        ...prev,
        priority: suggestion.priority || prev.priority,
        category: suggestion.category || prev.category,
        tags: suggestion.tags ? suggestion.tags.join(', ') : prev.tags,
      }));

      setAiSuggestion(suggestion);

    } catch (error) {
      alert('AI suggestion failed. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setLoading(true);
    try {
      const taskData = {
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        category: formData.category,
        status: 'todo'
      };

      if (formData.dueDate) taskData.dueDate = formData.dueDate;
      if (formData.tags) {
        taskData.tags = formData.tags.split(',').map(t => t.trim()).filter(Boolean);
      }

      await createTask(taskData);
      setFormData({ title: '', description: '', priority: 'medium', category: 'other', dueDate: '', tags: '' });
      setAiSuggestion(null);
      onClose();
    } catch (error) {
      alert('Failed to create task: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({ title: '', description: '', priority: 'medium', category: 'other', dueDate: '', tags: '' });
    setAiSuggestion(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{ background: 'rgba(45, 36, 36, 0.4)', backdropFilter: 'blur(8px)' }}
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ border: '1px solid #E8E3DC' }}
      >
        <div className="p-8 pb-6">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-2xl font-semibold" style={{ color: '#2D2424' }}>
              Create New Task
            </h2>
            <button onClick={handleClose} className="p-2 rounded-xl hover:bg-gray-50 transition" style={{ color: '#8B7B6F' }}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm" style={{ color: '#8B7B6F' }}>Fill in details or let AI help</p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
              Title <span style={{ color: '#E07856' }}>*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Prepare for AWS certification"
                className="flex-1 px-4 py-3 rounded-xl focus:outline-none transition"
                style={{ border: '1.5px solid #E8E3DC' }}
                onFocus={(e) => e.target.style.borderColor = '#E07856'}
                onBlur={(e) => e.target.style.borderColor = '#E8E3DC'}
                required
              />
              {/* AI Suggest Button */}
              <button
                type="button"
                onClick={handleAISuggest}
                disabled={aiLoading}
                className="px-4 py-3 rounded-xl font-medium transition whitespace-nowrap flex items-center gap-2"
                style={{
                  background: aiLoading ? '#F5F1EC' : '#2D2424',
                  color: aiLoading ? '#8B7B6F' : '#FFFFFF',
                  border: '1.5px solid #E8E3DC'
                }}
              >
                {aiLoading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    <span>Thinking...</span>
                  </>
                ) : (
                  <>
                    <span>✨</span>
                    <span>AI</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {aiSuggestion && (
            <div
              className="rounded-2xl p-4 space-y-3"
              style={{ background: '#FAF8F5', border: '1.5px solid #E8E3DC' }}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">✨</span>
                <p className="text-sm font-semibold" style={{ color: '#2D2424' }}>
                  AI Suggestions Applied
                </p>
              </div>

              <p className="text-sm" style={{ color: '#8B7B6F' }}>
                {aiSuggestion.reasoning}
              </p>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs rounded-lg font-medium" style={{ background: '#FFE7DB', color: '#D67356' }}>
                  {aiSuggestion.priority?.toUpperCase()} priority
                </span>
                <span className="px-3 py-1 text-xs rounded-lg font-medium" style={{ background: '#F5F1EC', color: '#5A4A42' }}>
                  {aiSuggestion.suggestedDeadline}
                </span>
                <span className="px-3 py-1 text-xs rounded-lg font-medium" style={{ background: '#F5F1EC', color: '#5A4A42' }}>
                  ~{aiSuggestion.estimatedDays} days
                </span>
              </div>

              {aiSuggestion.breakdown && aiSuggestion.breakdown.length > 0 && (
                <div>
                  <p className="text-xs font-semibold mb-2" style={{ color: '#5A4A42' }}>
                    SUGGESTED SUBTASKS
                  </p>
                  <ul className="space-y-1">
                    {aiSuggestion.breakdown.map((step, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm" style={{ color: '#5A4A42' }}>
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: '#E8E3DC', color: '#8B7B6F' }}>
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details..."
              rows="2"
              className="w-full px-4 py-3 rounded-xl focus:outline-none transition resize-none"
              style={{ border: '1.5px solid #E8E3DC' }}
              onFocus={(e) => e.target.style.borderColor = '#E07856'}
              onBlur={(e) => e.target.style.borderColor = '#E8E3DC'}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition cursor-pointer"
                style={{ border: '1.5px solid #E8E3DC', background: '#FFFFFF', color: '#2D2424' }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition cursor-pointer"
                style={{ border: '1.5px solid #E8E3DC', background: '#FFFFFF', color: '#2D2424' }}
              >
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="shopping">Shopping</option>
                <option value="health">Health</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl focus:outline-none transition"
              style={{ border: '1.5px solid #E8E3DC', color: '#2D2424' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>Tags</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="urgent, meeting, client"
              className="w-full px-4 py-3 rounded-xl focus:outline-none transition"
              style={{ border: '1.5px solid #E8E3DC' }}
              onFocus={(e) => e.target.style.borderColor = '#E07856'}
              onBlur={(e) => e.target.style.borderColor = '#E8E3DC'}
            />
            <p className="text-xs mt-1.5" style={{ color: '#A89B8F' }}>Separate with commas</p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-6 py-3 rounded-xl transition font-medium"
              style={{ border: '1.5px solid #E8E3DC', color: '#5A4A42' }}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 text-white rounded-xl transition font-medium disabled:opacity-50"
              style={{ background: '#E07856' }}
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTaskModal;