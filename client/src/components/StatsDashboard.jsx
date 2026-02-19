import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import StatsCard from './StatsCard';

function StatsDashboard() {
  const { stats } = useTaskContext();

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map(i => (
          <div 
            key={i} 
            className="h-32 animate-pulse rounded-2xl"
            style={{ background: '#F5F1EC' }}
          ></div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatsCard
        title="Total Tasks"
        value={stats.total || 0}
        icon="📋"
        color="neutral"
      />
      <StatsCard
        title="Completed"
        value={stats.completed || 0}
        icon="✓"
        color="green"
      />
      <StatsCard
        title="In Progress"
        value={stats.inProgress || 0}
        icon="○"
        color="orange"
      />
      <StatsCard
        title="Completion Rate"
        value={`${stats.completionRate || 0}%`}
        icon="📊"
        color="terracotta"
      />
    </div>
  );
}

export default StatsDashboard;