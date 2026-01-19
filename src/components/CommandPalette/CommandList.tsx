import React, { useRef, useEffect } from 'react';
import type { Command } from '../../types';
import { CommandItem } from './CommandItem';
import { Search } from 'lucide-react';

interface CommandListProps {
  commands: Command[];
  selectedIndex: number;
  searchQuery: string;
  onCommandClick: (command: Command) => void;
}

export const CommandList: React.FC<CommandListProps> = ({
  commands,
  selectedIndex,
  searchQuery,
  onCommandClick,
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLDivElement>(null);

  // Scroll selected item into view
  useEffect(() => {
    if (selectedRef.current && listRef.current) {
      selectedRef.current.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      });
    }
  }, [selectedIndex]);

  if (commands.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 py-16">
        <Search className="w-16 h-16 mb-4 opacity-30" />
        <p className="text-lg font-medium">No commands found</p>
        <p className="text-sm mt-2 text-slate-500">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div ref={listRef} className="overflow-y-auto">
      {commands.map((cmd, index) => (
        <div
          key={cmd.id}
          ref={index === selectedIndex ? selectedRef : null}
        >
          <CommandItem
            command={cmd}
            isSelected={index === selectedIndex}
            searchQuery={searchQuery}
            onClick={() => onCommandClick(cmd)}
          />
        </div>
      ))}
    </div>
  );
};