import { useState, useEffect } from 'react';
import type { Command } from '../types';
import { generateId, detectTags } from '../utils/commandUtils';
import { generateMockCommands } from '../utils/mockData';

const STORAGE_KEY = 'terminal-commands';
const MAX_COMMANDS = 500;

export const useCommands = () => {
  const [commands, setCommands] = useState<Command[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : generateMockCommands();
      }
    } catch (error) {
      console.error('Failed to load commands from localStorage:', error);
    }
    return generateMockCommands();
  });
  
  // Persist to localStorage whenever commands change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(commands));
    } catch (error) {
      console.error('Failed to save commands to localStorage:', error);
    }
  }, [commands]);
  
  const addCommand = (command: string, directory: string) => {
    if (!command.trim()) return;
    
    const existing = commands.find(c => c.command === command.trim());
    
    if (existing) {
      // Update existing command: increment frequency and update timestamp
      setCommands(prev => prev.map(c => 
        c.id === existing.id 
          ? { ...c, frequency: c.frequency + 1, timestamp: Date.now() }
          : c
      ));
    } else {
      // Add new command
      const newCommand: Command = {
        id: generateId(),
        command: command.trim(),
        timestamp: Date.now(),
        directory,
        frequency: 1,
        tags: detectTags(command),
      };
      
      setCommands(prev => [newCommand, ...prev].slice(0, MAX_COMMANDS));
    }
  };
  
  const deleteCommand = (id: string) => {
    setCommands(prev => prev.filter(c => c.id !== id));
  };
  
  const clearCommands = () => {
    if (confirm('Are you sure you want to clear all commands?')) {
      setCommands([]);
    }
  };
  
  const resetToMock = () => {
    if (confirm('Reset to mock data? This will replace all current commands.')) {
      setCommands(generateMockCommands());
    }
  };
  
  return { 
    commands, 
    addCommand, 
    deleteCommand,
    clearCommands,
    resetToMock
  };
};