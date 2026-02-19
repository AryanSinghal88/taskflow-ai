import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import StatsDashboard from './StatsDashboard';
import TaskCard from './TaskCard';
import AddTaskModal from './AddTaskModal';
import GoalModal from './GoalModal';

function Dashboard() {
  const { tasks, loading } = useTaskContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  return (
    <div className="min-h-screen" style={{ background: '#FAF8F5' }}>
      <header className="sticky top-0 z-40 backdrop-blur-sm bg-white/80 border-b" style={{ borderColor: '#E8E3DC' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: '#E07856' }}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-semibold" style={{ color: '#2D2424' }}>
                  TaskFlow
                </h1>
                <p className="text-sm" style={{ color: '#8B7B6F' }}>
                  Organize with ease
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsGoalModalOpen(true)}
                className="px-5 py-2.5 rounded-xl font-medium transition"
                style={{ background: '#FAF8F5', color: '#5A4A42', border: '1.5px solid #E8E3DC' }}
              >
                🎯 Goal Mode
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-2.5 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200"
                style={{ background: '#E07856' }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">+</span>
                  <span>New Task</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <StatsDashboard />
        </div>
        <div className="mb-8">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {[
              { value: 'all', label: 'All', count: tasks.length },
              { value: 'todo', label: 'To Do', count: tasks.filter(t => t.status === 'todo').length },
              { value: 'in-progress', label: 'In Progress', count: tasks.filter(t => t.status === 'in-progress').length },
              { value: 'completed', label: 'Done', count: tasks.filter(t => t.status === 'completed').length }
            ].map(tab => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                  filter === tab.value
                    ? 'shadow-sm'
                    : 'hover:shadow-sm'
                }`}
                style={{
                  background: filter === tab.value ? '#E07856' : '#FFFFFF',
                  color: filter === tab.value ? '#FFFFFF' : '#5A4A42',
                  border: filter === tab.value ? 'none' : '1px solid #E8E3DC'
                }}
              >
                <div className="flex items-center gap-2">
                  <span>{tab.label}</span>
                  <span 
                    className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      background: filter === tab.value ? 'rgba(255,255,255,0.2)' : '#F5F1EC',
                      color: filter === tab.value ? '#FFFFFF' : '#8B7B6F'
                    }}
                  >
                    {tab.count}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div 
                key={i} 
                className="h-48 animate-pulse rounded-2xl"
                style={{ background: '#FFFFFF', border: '1px solid #E8E3DC' }}
              ></div>
            ))}
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-20">
            <div 
              className="inline-flex w-24 h-24 items-center justify-center rounded-3xl mb-6"
              style={{ background: '#F5F1EC' }}
            >
              <span className="text-5xl">
                {filter === 'all' ? '✨' : filter === 'completed' ? '🎉' : '📝'}
              </span>
            </div>
            <h3 className="text-2xl font-semibold mb-2" style={{ color: '#2D2424' }}>
              {filter === 'all' ? 'No tasks yet' : `No ${filter.replace('-', ' ')} tasks`}
            </h3>
            <p className="text-base mb-8 max-w-md mx-auto" style={{ color: '#8B7B6F' }}>
              {filter === 'all' 
                ? 'Create your first task to start organizing your day'
                : `You don't have any ${filter.replace('-', ' ')} tasks at the moment`
              }
            </p>
            {filter === 'all' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-3 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200 inline-flex items-center gap-2"
                style={{ background: '#E07856' }}
              >
                <span className="text-lg">+</span>
                Create Your First Task
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map(task => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>
        )}
      </main>

      <AddTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <GoalModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
      />
    </div>
  );
}

export default Dashboard;