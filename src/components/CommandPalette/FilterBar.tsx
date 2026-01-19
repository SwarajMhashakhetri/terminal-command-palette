import React from 'react';
import { Calendar, Tag, Folder } from 'lucide-react';
import type { Filter, DateRange } from '../../types';

interface FilterBarProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  availableTags: string[];
  availableDirectories: string[];
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filter,
  onFilterChange,
  availableTags,
  availableDirectories,
}) => {
  return (
    <div className="flex gap-2 flex-wrap">
      {/* Date Range Filter */}
      <div className="flex items-center gap-2 bg-slate-700 border border-slate-600 rounded-lg px-3 py-1.5">
        <Calendar className="w-4 h-4 text-slate-400" />
        <select
          value={filter.dateRange}
          onChange={e => onFilterChange({ ...filter, dateRange: e.target.value as DateRange })}
          className="bg-transparent text-sm text-slate-200 focus:outline-none cursor-pointer"
        >
          <option value="all">All time</option>
          <option value="today">Today</option>
          <option value="week">This week</option>
          <option value="month">This month</option>
        </select>
      </div>

      {/* Tag Filter */}
      <div className="flex items-center gap-2 bg-slate-700 border border-slate-600 rounded-lg px-3 py-1.5">
        <Tag className="w-4 h-4 text-slate-400" />
        <select
          value={filter.tag || ''}
          onChange={e => onFilterChange({ ...filter, tag: e.target.value || undefined })}
          className="bg-transparent text-sm text-slate-200 focus:outline-none cursor-pointer"
        >
          <option value="">All tags</option>
          {availableTags.map(tag => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {/* Directory Filter */}
      <div className="flex items-center gap-2 bg-slate-700 border border-slate-600 rounded-lg px-3 py-1.5 flex-1 min-w-[200px]">
        <Folder className="w-4 h-4 text-slate-400" />
        <select
          value={filter.directory || ''}
          onChange={e => onFilterChange({ ...filter, directory: e.target.value || undefined })}
          className="bg-transparent text-sm text-slate-200 focus:outline-none cursor-pointer w-full"
        >
          <option value="">All directories</option>
          {availableDirectories.map(dir => (
            <option key={dir} value={dir}>
              {dir}
            </option>
          ))}
        </select>
      </div>

      {/* Clear Filters */}
      {(filter.tag || filter.directory || filter.dateRange !== 'all') && (
        <button
          onClick={() => onFilterChange({ dateRange: 'all' })}
          className="px-3 py-1.5 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded-lg transition-colors border border-slate-600"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};