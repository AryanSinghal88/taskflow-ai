import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { aiAPI } from '../services/api';

function GoalModal({ isOpen, onClose }) {
  const { createTask } = useTaskContext();

  const [goal, setGoal] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [suggestion, setSuggestion] = useState(null); 
  const [creating, setCreating] = useState(false);
  const [selectedTasks, setSelectedTasks] = useState([]); 

  const handleGetSuggestions = async () => {
    if (!goal.trim()) {
      alert('Please enter a goal first');
      return;
    }

    try {
      setAiLoading(true);
      setSuggestion(null);
      setSelectedTasks([]);

      const response = await aiAPI.getGoalTasks(goal);
      const data = response.data;

      setSuggestion(data);
      setSelectedTasks(data.tasks.map((_, index) => index));

    } catch (error) {
      alert('Failed to get suggestions. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const toggleTask = (index) => {
    setSelectedTasks(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleCreateAll = async () => {
    if (selectedTasks.length === 0) {
      alert('Please select at least one task');
      return;
    }

    try {
      setCreating(true);

      const tasksToCreate = selectedTasks.map(i => suggestion.tasks[i]);

      for (const task of tasksToCreate) {
        await createTask({
          title: task.title,
          priority: task.priority,
          category: task.category,
          status: 'todo',
          description: task.why
        });
      }

      setGoal('');
      setSuggestion(null);
      setSelectedTasks([]);
      onClose();

    } catch (error) {
      alert('Failed to create tasks. Please try again.');
    } finally {
      setCreating(false);
    }
  };

  const handleClose = () => {
    setGoal('');
    setSuggestion(null);
    setSelectedTasks([]);
    onClose();
  };

  if (!isOpen) return null;

  const priorityColors = {
    low: { bg: '#F5F1EC', text: '#6B7A5A' },
    medium: { bg: '#FFF4E6', text: '#8B6F47' },
    high: { bg: '#FFE7DB', text: '#D67356' },
    urgent: { bg: '#FFE3E3', text: '#C84848' }
  };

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
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                style={{ background: '#FAF8F5' }}>
                🎯
              </div>
              <h2 className="text-2xl font-semibold" style={{ color: '#2D2424' }}>
                Goal Mode
              </h2>
            </div>
            <button onClick={handleClose} className="p-2 rounded-xl hover:bg-gray-50 transition" style={{ color: '#8B7B6F' }}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm mt-1" style={{ color: '#8B7B6F' }}>
            Tell AI your goal — it'll create a full task plan for you
          </p>
        </div>

        <div className="px-8 pb-8 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
              What's your goal?
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGetSuggestions()}
                placeholder="e.g., Get a full stack job in 3 months"
                className="flex-1 px-4 py-3 rounded-xl focus:outline-none transition"
                style={{ border: '1.5px solid #E8E3DC' }}
                onFocus={(e) => e.target.style.borderColor = '#E07856'}
                onBlur={(e) => e.target.style.borderColor = '#E8E3DC'}
              />
              <button
                type="button"
                onClick={handleGetSuggestions}
                disabled={aiLoading}
                className="px-4 py-3 rounded-xl font-medium transition flex items-center gap-2"
                style={{
                  background: aiLoading ? '#F5F1EC' : '#2D2424',
                  color: aiLoading ? '#8B7B6F' : '#FFFFFF',
                }}
              >
                {aiLoading ? (
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                ) : (
                  <span>✨</span>
                )}
              </button>
            </div>
          </div>

          {/* AI Results */}
          {suggestion && (
            <div className="space-y-4">
              {/* Goal Summary */}
              <div className="p-4 rounded-2xl" style={{ background: '#FAF8F5', border: '1.5px solid #E8E3DC' }}>
                <p className="text-sm font-semibold mb-1" style={{ color: '#2D2424' }}>
                  {suggestion.goalSummary}
                </p>
                <p className="text-xs" style={{ color: '#8B7B6F' }}>
                  Estimated timeframe: {suggestion.timeframe}
                </p>
              </div>

              {/* Task List */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold" style={{ color: '#5A4A42' }}>
                    SELECT TASKS TO ADD ({selectedTasks.length}/{suggestion.tasks.length})
                  </p>
                  <button
                    onClick={() =>
                      selectedTasks.length === suggestion.tasks.length
                        ? setSelectedTasks([])
                        : setSelectedTasks(suggestion.tasks.map((_, i) => i))
                    }
                    className="text-xs font-medium"
                    style={{ color: '#E07856' }}
                  >
                    {selectedTasks.length === suggestion.tasks.length ? 'Deselect all' : 'Select all'}
                  </button>
                </div>

                <div className="space-y-2">
                  {suggestion.tasks.map((task, index) => {
                    const isSelected = selectedTasks.includes(index);
                    const colors = priorityColors[task.priority] || priorityColors.medium;

                    return (
                      <div
                        key={index}
                        onClick={() => toggleTask(index)}
                        className="p-4 rounded-xl cursor-pointer transition"
                        style={{
                          border: `1.5px solid ${isSelected ? '#E07856' : '#E8E3DC'}`,
                          background: isSelected ? '#FFF8F5' : '#FFFFFF'
                        }}
                      >
                        <div className="flex items-start gap-3">
                          {/* Checkbox */}
                          <div
                            className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 transition"
                            style={{
                              background: isSelected ? '#E07856' : '#F5F1EC',
                              border: `2px solid ${isSelected ? '#E07856' : '#E8E3DC'}`
                            }}
                          >
                            {isSelected && (
                              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>

                          {/* Task Info */}
                          <div className="flex-1">
                            <p className="font-medium text-sm mb-1" style={{ color: '#2D2424' }}>
                              {task.title}
                            </p>
                            <p className="text-xs mb-2" style={{ color: '#8B7B6F' }}>
                              {task.why}
                            </p>
                            <div className="flex gap-2">
                              <span className="px-2 py-0.5 text-xs rounded-md font-medium"
                                style={{ background: colors.bg, color: colors.text }}>
                                {task.priority}
                              </span>
                              <span className="px-2 py-0.5 text-xs rounded-md"
                                style={{ background: '#F5F1EC', color: '#8B7B6F' }}>
                                ~{task.estimatedDays}d
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={handleCreateAll}
                disabled={creating || selectedTasks.length === 0}
                className="w-full py-3 text-white rounded-xl font-medium transition disabled:opacity-50"
                style={{ background: '#E07856' }}
              >
                {creating
                  ? 'Creating tasks...'
                  : `Add ${selectedTasks.length} Task${selectedTasks.length !== 1 ? 's' : ''} to Board`
                }
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GoalModal;