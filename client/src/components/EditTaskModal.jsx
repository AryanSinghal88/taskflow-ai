import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';

function EditTaskModal({ isOpen, onClose, task }) {
  const { updateTask } = useTaskContext();
  
  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description || '',
    priority: task.priority || 'medium',
    category: task.category || 'other',
    dueDate: task.dueDate || '',
    tags: task.tags || ''
  });
  
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
        await updateTask(task._id,formData);
        onClose();
    }
    catch (error) {
      alert('Failed to update task: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-fadeIn"
      style={{
        background: 'rgba(45, 36, 36, 0.4)',
        backdropFilter: 'blur(8px)'
      }}
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto transform transition-all animate-slideUp"
        onClick={(e) => e.stopPropagation()}
        style={{ border: '1px solid #E8E3DC' }}
      >
        <div className="p-8 pb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-semibold" style={{ color: '#2D2424' }}>
              Edit Task
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-gray-50 transition"
              style={{ color: '#8B7B6F' }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm" style={{ color: '#8B7B6F' }}>
            Fill in the details below
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
              Title <span style={{ color: '#E07856' }}>*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Complete project proposal"
              className="w-full px-4 py-3 rounded-xl focus:outline-none transition"
              style={{ 
                border: '1.5px solid #E8E3DC',
                background: '#FFFFFF'
              }}
              onFocus={(e) => e.target.style.borderColor = '#E07856'}
              onBlur={(e) => e.target.style.borderColor = '#E8E3DC'}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details..."
              rows="3"
              className="w-full px-4 py-3 rounded-xl focus:outline-none transition resize-none"
              style={{ 
                border: '1.5px solid #E8E3DC',
                background: '#FFFFFF'
              }}
              onFocus={(e) => e.target.style.borderColor = '#E07856'}
              onBlur={(e) => e.target.style.borderColor = '#E8E3DC'}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition cursor-pointer"
                style={{ 
                  border: '1.5px solid #E8E3DC',
                  background: '#FFFFFF',
                  color: '#2D2424'
                }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition cursor-pointer"
                style={{ 
                  border: '1.5px solid #E8E3DC',
                  background: '#FFFFFF',
                  color: '#2D2424'
                }}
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
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
              Due Date
            </label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl focus:outline-none transition"
              style={{ 
                border: '1.5px solid #E8E3DC',
                background: '#FFFFFF',
                color: '#2D2424'
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#5A4A42' }}>
              Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="urgent, meeting, client"
              className="w-full px-4 py-3 rounded-xl focus:outline-none transition"
              style={{ 
                border: '1.5px solid #E8E3DC',
                background: '#FFFFFF'
              }}
              onFocus={(e) => e.target.style.borderColor = '#E07856'}
              onBlur={(e) => e.target.style.borderColor = '#E8E3DC'}
            />
            <p className="text-xs mt-1.5" style={{ color: '#A89B8F' }}>
              Separate with commas
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-xl transition font-medium"
              style={{ 
                border: '1.5px solid #E8E3DC',
                color: '#5A4A42',
                background: '#FFFFFF'
              }}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 text-white rounded-xl transition font-medium shadow-sm hover:shadow-md disabled:opacity-50"
              style={{ background: '#E07856' }}
              disabled={loading}
            >
              {loading ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default EditTaskModal;