import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import type { Command, Filter, DateRange } from '../../types';
import { rankCommand } from '../../utils/commandUtils';
import { CommandItem } from './CommandItem';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  commands: Command[];
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ 
  isOpen, 
  onClose, 
  commands 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filter, setFilter] = useState<Filter>({ dateRange: 'all' });
  const [isEditing, setIsEditing] = useState(false);
  const [editedCommand, setEditedCommand] = useState('');
  const [copied, setCopied] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  
  const filteredCommands = useMemo(() => {
    let filtered = commands;
    
    // Filter by directory
    if (filter.directory) {
      filtered = filtered.filter(c => c.directory === filter.directory);
    }
    
    // Filter by tag
    if (filter.tag && filter.tag !== '') {
      filtered = filtered.filter(c => c.tags.includes(filter.tag as string));
    }
    
    // Filter by date range
    if (filter.dateRange !== 'all') {
      const now = Date.now();
      const ranges: Record<Exclude<DateRange, 'all'>, number> = {
        today: 24 * 60 * 60 * 1000,
        week: 7 * 24 * 60 * 60 * 1000,
        month: 30 * 24 * 60 * 60 * 1000,
      };
      filtered = filtered.filter(c => now - c.timestamp < ranges[filter.dateRange as Exclude<DateRange, 'all'>]);
    }
    
    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(c => 
        c.command.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Rank and sort
    return filtered
      .map(cmd => ({ cmd, score: rankCommand(cmd, searchQuery) }))
      .sort((a, b) => b.score - a.score)
      .map(({ cmd }) => cmd)
      .slice(0, 50); // Limit to top 50 results
  }, [commands, searchQuery, filter]);
  
  // Reset state when palette opens
  useEffect(() => {
    if (isOpen) {
      setSearchQuery('');
      setSelectedIndex(0);
      setIsEditing(false);
      setCopied(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);
  
  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery, filter]);
  
  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isEditing) {
          setIsEditing(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(i => Math.min(i + 1, filteredCommands.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          if (e.metaKey || e.ctrlKey) {
            // Cmd/Ctrl + Enter to edit
            setIsEditing(true);
            setEditedCommand(filteredCommands[selectedIndex].command);
          } else {
            // Enter to copy
            copyToClipboard(isEditing ? editedCommand : filteredCommands[selectedIndex].command);
          }
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose, isEditing, editedCommand]);
  
  // Scroll selected item into view
  useEffect(() => {
    if (listRef.current) {
      const selectedElement = listRef.current.children[selectedIndex] as HTMLElement;
      selectedElement?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [selectedIndex]);
  
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  
  const uniqueTags = useMemo(() => {
    const tags = new Set<string>();
    commands.forEach(c => c.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [commands]);
  
  const uniqueDirectories = useMemo(() => {
    return Array.from(new Set(commands.map(c => c.directory))).sort();
  }, [commands]);
  
  if (!isOpen) return null;
  
  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-3xl max-h-[600px] flex flex-col border border-slate-700 animate-in fade-in slide-in-from-top-4 duration-200">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-700">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search commands..."
              className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={onClose}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Filters */}
          <div className="flex gap-2 mt-3 flex-wrap">
            <select
              value={filter.dateRange}
              onChange={e => setFilter(f => ({ ...f, dateRange: e.target.value as DateRange }))}
              className="px-3 py-1.5 bg-slate-700 border border-slate-600 rounded text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="all">All time</option>
              <option value="today">Today</option>
              <option value="week">This week</option>
              <option value="month">This month</option>
            </select>
            
            <select
              value={filter.tag || ''}
              onChange={e => setFilter(f => ({ ...f, tag: e.target.value || undefined }))}
              className="px-3 py-1.5 bg-slate-700 border border-slate-600 rounded text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="">All tags</option>
              {uniqueTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
            
            <select
              value={filter.directory || ''}
              onChange={e => setFilter(f => ({ ...f, directory: e.target.value || undefined }))}
              className="flex-1 min-w-[200px] px-3 py-1.5 bg-slate-700 border border-slate-600 rounded text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="">All directories</option>
              {uniqueDirectories.map(dir => (
                <option key={dir} value={dir}>{dir}</option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Command List */}
        <div ref={listRef} className="flex-1 overflow-y-auto">
          {filteredCommands.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 py-12">
              <Search className="w-12 h-12 mb-3 opacity-50" />
              <p className="text-lg">No commands found</p>
              <p className="text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredCommands.map((cmd, index) => (
              <CommandItem
                key={cmd.id}
                command={cmd}
                isSelected={index === selectedIndex}
                searchQuery={searchQuery}
                onClick={() => copyToClipboard(cmd.command)}
              />
            ))
          )}
        </div>
        
        {/* Edit Mode */}
        {isEditing && filteredCommands[selectedIndex] && (
          <div className="p-4 border-t border-slate-700 bg-slate-900/50">
            <div className="flex gap-2">
              <input
                type="text"
                value={editedCommand}
                onChange={e => setEditedCommand(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    copyToClipboard(editedCommand);
                  } else if (e.key === 'Escape') {
                    setIsEditing(false);
                  }
                }}
                className="flex-1 px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                autoFocus
              />
              <button
                onClick={() => copyToClipboard(editedCommand)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors"
              >
                Copy
                </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        
        {/* Footer with keyboard shortcuts */}
        <div className="px-4 py-2 border-t border-slate-700 bg-slate-900/30 text-xs text-slate-400 flex items-center justify-between">
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-700 rounded border border-slate-600 font-mono">↵</kbd>
              <span>copy</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-700 rounded border border-slate-600 font-mono">⌘↵</kbd>
              <span>edit</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-700 rounded border border-slate-600 font-mono">esc</kbd>
              <span>close</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            {copied && <span className="text-green-400">✓ Copied!</span>}
            <span>{filteredCommands.length} result{filteredCommands.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>
    </div>
  );
};