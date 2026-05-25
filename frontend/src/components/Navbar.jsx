import React from 'react';
import { Layers, Sun, Moon, User } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className="sticky top-0 z-50 w-full px-4 py-3 border-b border-slate-200/60 dark:border-slate-800/40 glass-panel">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-600 dark:bg-indigo-500 rounded-xl text-white shadow-md shadow-indigo-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
              TaskFlow
            </span>
          </div>
        </div>

        {/* Middle Navigation Links - Sleek responsive list */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#dashboard" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 transition-colors">
            Dashboard
          </a>
          <a href="#tasks" className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors">
            Tasks
          </a>
          <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-100 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300">
            v1.0.0
          </span>
        </div>

        {/* Controls: Theme Toggle & Profile Button */}
        <div className="flex items-center gap-3">
          {/* Dark / Light Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-200"
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* User Profile Avatar */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800/60">
            <button className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-all">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                JD
              </div>
              <span className="hidden sm:inline text-xs font-medium text-slate-600 dark:text-slate-300 pr-1">
                John Doe
              </span>
            </button>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
