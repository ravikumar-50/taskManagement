import React from 'react';
import { Trash2, Edit2, CheckCircle, Circle, Clock } from 'lucide-react';

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  
  // Custom badges for priority levels
  const priorityConfigs = {
    high: {
      bg: 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400 border-rose-200/50 dark:border-rose-900/30',
      dot: 'bg-rose-500'
    },
    medium: {
      bg: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30',
      dot: 'bg-amber-500'
    },
    low: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/30',
      dot: 'bg-emerald-500'
    }
  };

  const currentPriority = priorityConfigs[task.priority] || priorityConfigs.medium;

  // Format date helper
  const formatDate = (dateString) => {
    try {
      const options = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      return new Date(dateString).toLocaleDateString('en-US', options);
    } catch {
      return '';
    }
  };

  return (
    <div 
      className={`glass-panel p-5 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between h-full ${
        task.completed 
          ? 'bg-slate-100/50 dark:bg-slate-900/30 border-slate-200/40 dark:border-slate-800/30 opacity-65 hover:opacity-90' 
          : 'hover:translate-y-[-2px] hover:border-slate-300/80 dark:hover:border-slate-700/60'
      }`}
    >
      <div>
        {/* Card Header: Priority & Completion Toggle */}
        <div className="flex items-center justify-between mb-3.5">
          <span className={`flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full border ${currentPriority.bg}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${currentPriority.dot}`} />
            {task.priority}
          </span>

          <button
            onClick={() => onToggleComplete(task._id, !task.completed)}
            className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            title={task.completed ? "Mark Incomplete" : "Mark Complete"}
          >
            {task.completed ? (
              <CheckCircle className="w-5.5 h-5.5 text-emerald-500 fill-emerald-50 dark:fill-slate-900" />
            ) : (
              <Circle className="w-5.5 h-5.5 hover:scale-105 transition-transform" />
            )}
          </button>
        </div>

        {/* Task Title & Description */}
        <div className="mb-4">
          <h3 className={`text-base font-bold dark:text-white transition-all ${
            task.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800'
          }`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-sm mt-1.5 line-clamp-3 ${
              task.completed ? 'text-slate-400 dark:text-slate-500' : 'text-slate-600 dark:text-slate-400'
            }`}>
              {task.description}
            </p>
          )}
        </div>
      </div>

      {/* Card Footer: Timestamp & Action Buttons */}
      <div className="flex items-center justify-between pt-3.5 border-t border-slate-200/50 dark:border-slate-800/30 text-xs">
        <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          {formatDate(task.createdAt)}
        </span>

        {/* Quick action buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800/80 transition-all"
            title="Edit Task"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/20 transition-all"
            title="Delete Task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};

export default TaskCard;
