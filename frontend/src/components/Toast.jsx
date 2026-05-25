import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X, Info } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const typeConfig = {
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50',
      text: 'text-emerald-800 dark:text-emerald-300',
      icon: <CheckCircle className="w-5 h-5 text-emerald-500" />
    },
    error: {
      bg: 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/50',
      text: 'text-rose-800 dark:text-rose-300',
      icon: <AlertCircle className="w-5 h-5 text-rose-500" />
    },
    info: {
      bg: 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/50',
      text: 'text-indigo-800 dark:text-indigo-300',
      icon: <Info className="w-5 h-5 text-indigo-500" />
    }
  };

  const currentType = typeConfig[type] || typeConfig.success;

  return (
    <div className={`flex items-center justify-between gap-3 px-4 py-3 border rounded-xl shadow-lg glass-panel max-w-sm animate-soft-pulse ${currentType.bg} ${currentType.text}`}>
      <div className="flex items-center gap-2.5">
        {currentType.icon}
        <span className="text-sm font-medium">{message}</span>
      </div>
      <button 
        onClick={onClose}
        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
