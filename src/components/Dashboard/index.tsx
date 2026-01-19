import React, { useMemo } from 'react';
import { TrendingUp, Tag, BarChart3, Command as CommandIcon } from 'lucide-react';
import type { Command } from '../../types';
import { TagBadge } from '../common/TagBadge';

interface DashboardProps {
  commands: Command[];
}

export const Dashboard: React.FC<DashboardProps> = ({ commands }) => {
  const topCommands = useMemo(() => {
    return [...commands]
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, 10);
  }, [commands]);
  
  const stats = useMemo(() => {
    const totalCommands = commands.length;
    const totalExecutions = commands.reduce((sum, c) => sum + c.frequency, 0);
    const avgFrequency = totalCommands > 0 ? totalExecutions / totalCommands : 0;
    const last24h = commands.filter(c => Date.now() - c.timestamp < 24 * 60 * 60 * 1000).length;
    
    return { totalCommands, totalExecutions, avgFrequency: avgFrequency.toFixed(1), last24h };
  }, [commands]);
  
  const tagDistribution = useMemo(() => {
    const tagCounts: Record<string, number> = {};
    commands.forEach(c => {
      c.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });
    
    const maxCount = Math.max(...Object.values(tagCounts), 1);
    
    return Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag, count]) => ({ tag, count, percentage: (count / maxCount) * 100 }));
  }, [commands]);
  
  const directoryStats = useMemo(() => {
    const dirCounts: Record<string, number> = {};
    commands.forEach(c => {
      dirCounts[c.directory] = (dirCounts[c.directory] || 0) + 1;
    });
    
    return Object.entries(dirCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [commands]);
  
  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-slate-400 text-sm mb-1 flex items-center gap-2">
            <CommandIcon className="w-4 h-4" />
            Total Commands
          </div>
          <div className="text-3xl font-bold text-slate-200">{stats.totalCommands}</div>
        </div>
        
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-slate-400 text-sm mb-1 flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Total Executions
          </div>
          <div className="text-3xl font-bold text-slate-200">{stats.totalExecutions}</div>
        </div>
        
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-slate-400 text-sm mb-1 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Avg Frequency
          </div>
          <div className="text-3xl font-bold text-slate-200">{stats.avgFrequency}</div>
        </div>
        
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-slate-400 text-sm mb-1">Last 24 Hours</div>
          <div className="text-3xl font-bold text-slate-200">{stats.last24h}</div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Commands */}
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Top 10 Commands
          </h3>
          <div className="space-y-3">
            {topCommands.length === 0 ? (
              <p className="text-slate-400 text-center py-8">No commands yet</p>
            ) : (
              topCommands.map((cmd, index) => (
                <div key={cmd.id} className="flex items-center gap-3 group">
                  <div className="w-7 h-7 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-200 font-mono truncate group-hover:text-blue-400 transition-colors">
                      {cmd.command}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {cmd.frequency} execution{cmd.frequency !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {cmd.tags.slice(0, 2).map(tag => (
                      <TagBadge key={tag} tag={tag} />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Tag Distribution */}
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
            <Tag className="w-5 h-5 text-blue-500" />
            Command Categories
          </h3>
          <div className="space-y-3">
            {tagDistribution.length === 0 ? (
              <p className="text-slate-400 text-center py-8">No tags yet</p>
            ) : (
              tagDistribution.map(({ tag, count, percentage }) => (
                <div key={tag} className="flex items-center gap-3">
                  <div className="w-20">
                    <TagBadge tag={tag} />
                  </div>
                  <div className="flex-1">
                    <div className="h-2.5 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-slate-300 w-12 text-right font-medium">
                    {count}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* Directory Stats */}
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-slate-200 mb-4">Most Active Directories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {directoryStats.map(([dir, count]) => (
            <div key={dir} className="bg-slate-700/30 p-3 rounded border border-slate-600">
              <div className="text-sm text-slate-200 font-mono truncate">{dir}</div>
              <div className="text-xs text-slate-400 mt-1">{count} command{count !== 1 ? 's' : ''}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};