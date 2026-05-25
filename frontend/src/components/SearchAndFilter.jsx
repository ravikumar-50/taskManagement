import React from 'react';
import { Search, Filter } from 'lucide-react';

const SearchAndFilter = ({ 
  searchQuery, 
  setSearchQuery, 
  filterStatus, 
  setFilterStatus, 
  filterPriority, 
  setFilterPriority,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="glass-panel p-4 rounded-2xl flex flex-col gap-4">
      
      {/* Top Row: Search and Status Filters */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks by title or description..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all dark:text-white"
          />
        </div>

        {/* Status Filters (All, Pending, Completed) */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-900/80 rounded-xl gap-1">
          {['all', 'pending', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all duration-200 ${
                filterStatus === status
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-[1px] bg-slate-200/60 dark:bg-slate-800/40" />

      {/* Bottom Row: Priority & Sorting Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        
        {/* Priority Filter badges */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-semibold text-slate-400 dark:text-slate-500">
            <Filter className="w-3.5 h-3.5" /> Filter Priority:
          </span>
          <div className="flex gap-1">
            {['all', 'low', 'medium', 'high'].map((priority) => (
              <button
                key={priority}
                onClick={() => setFilterPriority(priority)}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg capitalize border transition-all ${
                  filterPriority === priority
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-800/60 dark:text-indigo-300 font-semibold'
                    : 'bg-transparent border-slate-200 hover:border-slate-300 dark:border-slate-800/50 dark:hover:border-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                {priority}
              </button>
            ))}
          </div>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority-high">Priority: High to Low</option>
            <option value="priority-low">Priority: Low to High</option>
          </select>
        </div>

      </div>

    </div>
  );
};

export default SearchAndFilter;
