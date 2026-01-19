import type { Command } from '../types';

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const detectTags = (command: string): string[] => {
  const tags: string[] = [];
  
  if (/^git /.test(command)) tags.push('git');
  if (/^npm |^yarn |^pnpm /.test(command)) tags.push('npm');
  if (/^docker/.test(command)) tags.push('docker');
  if (/^kubectl/.test(command)) tags.push('kubernetes');
  if (/^sudo |^chmod |^chown/.test(command)) tags.push('system');
  if (/^cd /.test(command)) tags.push('navigation');
  if (/^ls |^ll |^tree/.test(command)) tags.push('files');
  if (/^python |^pip /.test(command)) tags.push('python');
  if (/^cargo |^rustc/.test(command)) tags.push('rust');
  
  return tags;
};

export const getRecencyScore = (timestamp: number): number => {
  const daysSince = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
  
  if (daysSince < 1) return 1.0;
  if (daysSince < 7) return 0.7;
  if (daysSince < 30) return 0.4;
  return 0.1;
};

export const rankCommand = (cmd: Command, searchQuery: string): number => {
  const recencyScore = getRecencyScore(cmd.timestamp);
  const frequencyScore = Math.min(cmd.frequency / 10, 1);
  
  let matchScore = 0;
  
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    const command = cmd.command.toLowerCase();
    
    // Exact start match gets highest score
    if (command.startsWith(query)) {
      matchScore = 2.0;
    }
    // Contains match gets medium score
    else if (command.includes(query)) {
      matchScore = 1.5;
    }
    // Fuzzy match (sequential characters)
    else {
      const queryChars = query.split('');
      let cmdIndex = 0;
      let matches = 0;
      
      for (const char of queryChars) {
        const foundIndex = command.indexOf(char, cmdIndex);
        if (foundIndex !== -1) {
          matches++;
          cmdIndex = foundIndex + 1;
        }
      }
      
      matchScore = matches / queryChars.length;
    }
  } else {
    matchScore = 1.0;
  }
  
  // Weighted scoring: match quality matters most, then frequency, then recency
  return (frequencyScore * 0.6) + (recencyScore * 0.4) + (matchScore * 1.5);
};

export const formatTimestamp = (timestamp: number): string => {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  
  return new Date(timestamp).toLocaleDateString();
};

export const truncateCommand = (command: string, maxLength: number = 80): string => {
  if (command.length <= maxLength) return command;
  return command.slice(0, maxLength) + '...';
};