export interface Command {
    id: string;
    command: string;
    timestamp: number;
    directory: string;
    frequency: number;
    tags: string[];
  }
  
  export type DateRange = 'today' | 'week' | 'month' | 'all';
  
  export interface Filter {
    directory?: string;
    dateRange: DateRange;
    tag?: string;
  }
  
  export interface AppState {
    commands: Command[];
    isPaletteOpen: boolean;
    activeView: 'palette' | 'dashboard';
  }