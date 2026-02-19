import React from 'react';

function StatsCard({ title, value, icon, color = 'neutral' }) {
  const colorSchemes = {
    neutral: {
      bg: '#F5F1EC',
      border: '#E8E3DC',
      text: '#5A4A42'
    },
    green: {
      bg: '#E8F5E9',
      border: '#C8E6C9',
      text: '#4A7C59'
    },
    orange: {
      bg: '#FFF4E6',
      border: '#F4D9B8',
      text: '#8B6F47'
    },
    terracotta: {
      bg: '#FFE7DB',
      border: '#F4C4B0',
      text: '#D67356'
    }
  };

  const scheme = colorSchemes[color];

  return (
    <div 
      className="p-6 rounded-2xl transition hover:shadow-md"
      style={{
        background: scheme.bg,
        border: `1.5px solid ${scheme.border}`
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium mb-1" style={{ color: '#8B7B6F' }}>
            {title}
          </p>
          <p className="text-3xl font-bold" style={{ color: scheme.text }}>
            {value}
          </p>
        </div>
        {icon && (
          <div className="text-4xl opacity-40">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

export default StatsCard;