import React, { useState, useEffect } from 'react';
import { Plus, Check, X } from 'lucide-react';

const TaskForm = ({ onSubmit, editingTask, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  // Sync state if task is loaded for editing
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setPriority(editingTask.priority || 'medium');
      setError('');
    } else {
      resetForm();
    }
  }, [editingTask]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      ...(editingTask && { completed: editingTask.completed }) // maintain completed state on edit
    });

    resetForm();
  };

  const priorities = [
    { value: 'low', label: 'Low', color: 'border-emerald-300 dark:border-emerald-800 text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20 active:bg-emerald-500' },
    { value: 'medium', label: 'Medium', color: 'border-amber-300 dark:border-amber-800 text-amber-700 bg-amber-50/50 dark:bg-amber-950/20 active:bg-amber-500' },
    { value: 'high', label: 'High', color: 'border-rose-300 dark:border-rose-800 text-rose-700 bg-rose-50/50 dark:bg-rose-950/20 active:bg-rose-500' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-slate-800/40 relative">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-md font-bold text-slate-800 dark:text-white">
          {editingTask ? '📝 Edit Task' : '⚡ Create New Task'}
        </h2>
        {editingTask && (
          <button 
            onClick={onCancel}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            title="Cancel editing"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        
        {/* Title Input */}
        <div>
          <label htmlFor="task-title" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            Task Title *
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (e.target.value.trim()) setError('');
            }}
            placeholder="What needs to be done?"
            className={`w-full px-3.5 py-2 text-sm rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white ${
              error 
                ? 'border-rose-300 focus:border-rose-500 dark:border-rose-800' 
                : 'border-slate-200 focus:border-indigo-500 dark:border-slate-800/50'
            }`}
          />
          {error && <p className="text-xs text-rose-500 font-medium mt-1">{error}</p>}
        </div>

        {/* Description Textarea */}
        <div>
          <label htmlFor="task-desc" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            Description
          </label>
          <textarea
            id="task-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add some details or notes..."
            rows="3"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-900/50 dark:border-slate-800/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white resize-none"
          />
        </div>

        {/* Priority Select pills */}
        <div>
          <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
            Select Priority
          </span>
          <div className="grid grid-cols-3 gap-2">
            {priorities.map((p) => {
              const isSelected = priority === p.value;
              return (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`py-2 text-xs font-semibold rounded-xl border transition-all flex items-center justify-center gap-1 ${
                    isSelected
                      ? p.value === 'high' 
                        ? 'bg-rose-500 border-rose-500 text-white shadow-sm shadow-rose-500/20'
                        : p.value === 'medium'
                        ? 'bg-amber-500 border-amber-500 text-white shadow-sm shadow-amber-500/20'
                        : 'bg-emerald-500 border-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                      : `hover:border-slate-300 dark:hover:border-slate-700 ${p.color}`
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-2 mt-2">
          {editingTask && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="flex-[2] py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-indigo-500/10 flex items-center justify-center gap-1"
          >
            {editingTask ? (
              <>📝 Update Task</>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Create Task
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};

export default TaskForm;
