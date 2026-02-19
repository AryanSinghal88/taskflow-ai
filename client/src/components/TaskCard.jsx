import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import EditTaskModal from './EditTaskModal';

function TaskCard({ task }) {
  const { updateTask, deleteTask } = useTaskContext();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const statusColors = {
    'todo': {
      bg: '#F5F1EC',
      border: '#E8E3DC',
      text: '#5A4A42'
    },
    'in-progress': {
      bg: '#FFF4E6',
      border: '#F4D9B8',
      text: '#8B6F47'
    },
    'completed': {
      bg: '#E8F5EC',
      border: '#C8E6C9',
      text: '#4A7C59'
    }
  };

  const priorityColors = {
    'low': {
      bg: '#E8F5E9',
      text: '#4A7C59'
    },
    'medium': {
      bg: '#FFF4E6',
      text: '#8B6F47'
    },
    'high': {
      bg: '#FFE7DB',
      text: '#D67356'
    },
    'urgent': {
      bg: '#FFE3E3',
      text: '#C84848'
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await updateTask(task._id, { status: newStatus });
    } catch (error) {
      alert('Failed to update task');
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Delete "${task.title}"?`)) {
      try {
        await deleteTask(task._id);
      } catch (error) {
        alert('Failed to delete task');
      }
    }
  };

  const currentStatus = statusColors[task.status];

  return (
    <div 
      className="p-5 rounded-2xl transition hover:shadow-md"
      style={{
        background: currentStatus.bg,
        border: `1.5px solid ${currentStatus.border}`
      }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1" style={{ color: '#2D2424' }}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm mb-2" style={{ color: '#8B7B6F' }}>
              {task.description}
            </p>
          )}
        </div>
        <button
          onClick={handleDelete}
          className="ml-2 p-2 hover:bg-white/50 rounded-lg transition"
          style={{ color: '#8B7B6F' }}
          title="Delete task"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 items-center ">
        <select
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="px-3 py-1.5 text-sm rounded-lg cursor-pointer font-medium transition"
          style={{
            background: '#FFFFFF',
            border: `1.5px solid ${currentStatus.border}`,
            color: currentStatus.text
          }}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <span 
          className="px-3 py-1.5 text-xs font-semibold rounded-lg"
          style={{
            background: priorityColors[task.priority].bg,
            color: priorityColors[task.priority].text
          }}
        >
          {task.priority.toUpperCase()}
        </span>

        {task.category && (
          <span 
            className="px-3 py-1.5 text-xs font-medium rounded-lg"
            style={{
              background: '#F5F1EC',
              color: '#6B7A5A'
            }}
          >
            {task.category}
          </span>
        )}

        {task.dueDate && (
          <span 
            className="px-3 py-1.5 text-xs rounded-lg flex items-center gap-1.5"
            style={{
              background: '#FFFFFF',
              color: '#8B7B6F',
              border: '1px solid #E8E3DC'
            }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}

        <button onClick={()=>setIsEditOpen(true)} className='cursor-pointer hover:bg-white/50 rounded-lg transition p-2'>
            <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="20" height="20" viewBox="0 0 50 50">
                <path d="M 46.574219 3.425781 C 45.625 2.476563 44.378906 2 43.132813 2 C 41.886719 2 40.640625 2.476563 39.691406 3.425781 C 39.691406 3.425781 39.621094 3.492188 39.53125 3.585938 C 39.523438 3.59375 39.511719 3.597656 39.503906 3.605469 L 4.300781 38.804688 C 4.179688 38.929688 4.089844 39.082031 4.042969 39.253906 L 2.035156 46.742188 C 1.941406 47.085938 2.039063 47.453125 2.292969 47.707031 C 2.484375 47.898438 2.738281 48 3 48 C 3.085938 48 3.171875 47.988281 3.257813 47.964844 L 10.746094 45.957031 C 10.917969 45.910156 11.070313 45.820313 11.195313 45.695313 L 46.394531 10.5 C 46.40625 10.488281 46.410156 10.472656 46.417969 10.460938 C 46.507813 10.371094 46.570313 10.308594 46.570313 10.308594 C 48.476563 8.40625 48.476563 5.324219 46.574219 3.425781 Z M 45.160156 4.839844 C 46.277344 5.957031 46.277344 7.777344 45.160156 8.894531 C 44.828125 9.222656 44.546875 9.507813 44.304688 9.75 L 40.25 5.695313 C 40.710938 5.234375 41.105469 4.839844 41.105469 4.839844 C 41.644531 4.296875 42.367188 4 43.132813 4 C 43.898438 4 44.617188 4.300781 45.160156 4.839844 Z M 5.605469 41.152344 L 8.847656 44.394531 L 4.414063 45.585938 Z"></path>
            </svg>
        </button>
      </div>

      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {task.tags.map((tag, index) => (
            <span 
              key={index} 
              className="px-2.5 py-1 text-xs rounded-md font-medium"
              style={{
                background: '#E8E3DC',
                color: '#5A4A42'
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
        <EditTaskModal isOpen={isEditOpen} onClose={()=>{setIsEditOpen(false)}} task={task}></EditTaskModal>
      
    </div>
  );
}

export default TaskCard;