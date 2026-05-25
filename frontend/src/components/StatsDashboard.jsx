import React from 'react';
import { ClipboardList, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';

const StatsDashboard = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  
  // Calculate completion rate percentage safely
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="w-full">
      {/* Welcome & Dashboard header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
            Task Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Welcome back! Here's an overview of your current progress.
          </p>
        </div>
        
        {completionRate === 100 && total > 0 ? (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/50 text-xs font-semibold self-start md:self-auto">
            <TrendingUp className="w-4 h-4" />
            All tasks completed! Amazing job! 🎉
          </div>
        ) : total > 0 ? (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/40 text-xs font-semibold self-start md:self-auto">
            <TrendingUp className="w-4 h-4" />
            Completion Rate: {completionRate}%
          </div>
        ) : null}
      </div>

      {/* Grid of 3 beautifully stylized glassmorphism metrics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Total Tasks Card */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden group hover:scale-[1.02]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full -mr-5 -mt-5 group-hover:scale-110 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Total Tasks</span>
            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-800 dark:text-white">{total}</span>
            <span className="text-xs text-slate-400">registered</span>
          </div>
        </div>

        {/* Completed Tasks Card */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden group hover:scale-[1.02]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full -mr-5 -mt-5 group-hover:scale-110 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Completed</span>
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-800 dark:text-white">{completed}</span>
            <span className="text-xs text-emerald-500 font-medium">({completionRate}%)</span>
          </div>
        </div>

        {/* Pending Tasks Card */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden group hover:scale-[1.02]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full -mr-5 -mt-5 group-hover:scale-110 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Pending</span>
            <div className={`p-2.5 rounded-xl ${pending > 0 ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400' : 'bg-slate-50 dark:bg-slate-900 text-slate-400'}`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-800 dark:text-white">{pending}</span>
            {pending > 0 ? (
              <span className="text-xs text-amber-500 font-medium animate-pulse">active</span>
            ) : (
              <span className="text-xs text-slate-400">all clean</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default StatsDashboard;
