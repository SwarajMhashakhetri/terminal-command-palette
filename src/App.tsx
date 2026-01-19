import  { useState } from 'react';
import { Search, BarChart3, Command as CommandIcon, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { Dashboard } from './components/Dashboard';
import { useCommands } from './hooks/useCommands';
import { useKeyboard } from './hooks/useKeyboard';

type View = 'palette' | 'dashboard';

function App() {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [activeView, setActiveView] = useState<View>('palette');
  const [newCommand, setNewCommand] = useState('');
  const [newDirectory, setNewDirectory] = useState('~/projects/current');
  
  const { commands, addCommand, clearCommands, resetToMock } = useCommands();
  
  useKeyboard(() => setIsPaletteOpen(true));
  
  const handleAddCommand = () => {
    if (newCommand.trim()) {
      addCommand(newCommand, newDirectory);
      setNewCommand('');
    }
  };
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 sticky top-0 z-40">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <CommandIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Terminal Command Palette</h1>
              <p className="text-xs text-slate-400">Smart command history manager</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('palette')}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                activeView === 'palette' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <CommandIcon className="w-4 h-4" />
              Commands
            </button>
            
            <button
              onClick={() => setActiveView('dashboard')}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                activeView === 'dashboard' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </button>
            
            <div className="w-px h-8 bg-slate-700" />
            
            <button
              onClick={() => setIsPaletteOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Search className="w-4 h-4" />
              Search
              <kbd className="ml-2 px-2 py-1 bg-blue-700/50 rounded text-xs font-mono">⌘K</kbd>
            </button>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto">
        {activeView === 'palette' ? (
          <div className="p-6 space-y-6">
            {/* Add Command Section */}
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-500" />
                Add New Command
              </h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newCommand}
                  onChange={e => setNewCommand(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddCommand()}
                  placeholder="Enter command (e.g., git status)"
                  className="flex-1 px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
                <input
                  type="text"
                  value={newDirectory}
                  onChange={e => setNewDirectory(e.target.value)}
                  placeholder="Directory"
                  className="w-72 px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleAddCommand}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="flex gap-3">
              <button
                onClick={resetToMock}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset to Mock Data
              </button>
              <button
                onClick={clearCommands}
                className="px-4 py-2 bg-red-600/10 hover:bg-red-600/20 border border-red-600/30 text-red-400 rounded-lg transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Clear All Commands
              </button>
            </div>
            
            {/* Info Card */}
            <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-6 rounded-lg border border-blue-600/20">
              <h3 className="text-lg font-semibold mb-2 text-blue-300">Welcome to Terminal Command Palette!</h3>
              <p className="text-slate-300 mb-4">
                Press <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700 font-mono text-sm">⌘K</kbd> or 
                click the Search button to open the command palette. Search, filter, and quickly access your most-used commands.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                  <div className="text-sm font-semibold text-slate-200 mb-1">Fuzzy Search</div>
                  <div className="text-xs text-slate-400">Find commands quickly with intelligent matching</div>
                </div>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                  <div className="text-sm font-semibold text-slate-200 mb-1">Smart Ranking</div>
                  <div className="text-xs text-slate-400">Commands ranked by frequency and recency</div>
                </div>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                  <div className="text-sm font-semibold text-slate-200 mb-1">Keyboard First</div>
                  <div className="text-xs text-slate-400">Navigate entirely with your keyboard</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Dashboard commands={commands} />
        )}
      </main>
      
      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        commands={commands}
      />
    </div>
  );
}

export default App;