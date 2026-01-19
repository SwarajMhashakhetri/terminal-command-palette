import React from 'react';
import { Clock, Folder, TrendingUp } from 'lucide-react';
import type { Command } from '../../types';
import { formatTimestamp } from '../../utils/commandUtils';
import { TagBadge } from '../common/TagBadge';

interface CommandItemProps {
  command: Command;
  isSelected: boolean;
  searchQuery: string;
  onClick: () => void;
}

export const CommandItem: React.FC<CommandItemProps> = ({ 
  command, 
  isSelected, 
  searchQuery, 
  onClick 
}) => {
  const highlightMatch = (text: string) => {
    if (!searchQuery) return text;
    
    const query = searchQuery.toLowerCase();
    const lowerText = text.toLowerCase();
    const parts: React.ReactNode[] = [];
    let lastMatchEnd = 0;
    
    // Find all character matches
    const matches: number[] = [];
    let cmdIndex = 0;
    
    for (const char of query) {
      const foundIndex = lowerText.indexOf(char, cmdIndex);
      if (foundIndex !== -1) {
        matches.push(foundIndex);
        cmdIndex = foundIndex + 1;
      }
    }
    
    // Build highlighted string
    matches.forEach((matchIndex, i) => {
      if (matchIndex > lastMatchEnd) {
        parts.push(text.slice(lastMatchEnd, matchIndex));
      }
      parts.push(
        <span key={i} className="bg-blue-500/30 text-blue-200 rounded px-0.5">
          {text[matchIndex]}
        </span>
      );
      lastMatchEnd = matchIndex + 1;
    });
    
    if (lastMatchEnd < text.length) {
      parts.push(text.slice(lastMatchEnd));
    }
    
    return parts.length > 0 ? parts : text;
  };
  
  return (
    <div
      onClick={onClick}
      className={`px-4 py-3 cursor-pointer transition-all border-l-2 ${
        isSelected 
          ? 'bg-slate-700/50 border-blue-500' 
          : 'hover:bg-slate-700/30 border-transparent'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="font-mono text-sm text-slate-200 break-all">
            {highlightMatch(command.command)}
          </div>
          <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Folder className="w-3 h-3" />
              <span className="truncate max-w-[150px]">
                {command.directory.split('/').pop()}
              </span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatTimestamp(command.timestamp)}
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {command.frequency}x
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 items-start justify-end">
          {command.tags.slice(0, 3).map(tag => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </div>
  );
};