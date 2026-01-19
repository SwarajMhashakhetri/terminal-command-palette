import React from 'react';

interface TagBadgeProps {
  tag: string;
}

const TAG_COLORS: Record<string, string> = {
  git: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  npm: 'bg-red-500/20 text-red-300 border-red-500/30',
  docker: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  kubernetes: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  system: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  navigation: 'bg-green-500/20 text-green-300 border-green-500/30',
  files: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  python: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  rust: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
};

export const TagBadge: React.FC<TagBadgeProps> = ({ tag }) => {
  const colorClass = TAG_COLORS[tag] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
  
  return (
    <span className={`px-2 py-0.5 rounded text-xs border font-medium ${colorClass}`}>
      {tag}
    </span>
  );
};