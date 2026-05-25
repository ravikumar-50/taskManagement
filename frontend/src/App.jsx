import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StatsDashboard from './components/StatsDashboard';
import SearchAndFilter from './components/SearchAndFilter';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import Toast from './components/Toast';
import { taskService } from './services/api';
import { Sparkles, Info, RefreshCw } from 'lucide-react';

const App = () => {
  // Theme state (initialized from localStorage preference)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Task list and API status
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  
  // Filtering and Sorting state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Toast notifications state
  const [toasts, setToasts] = useState([]);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Initial fetch on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Show toast utility
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Fetch all tasks from server
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      showToast('Could not fetch tasks. Server offline?', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Create or Update task handler
  const handleFormSubmit = async (taskData) => {
    try {
      if (editingTask) {
        // Edit Mode
        const updated = await taskService.updateTask(editingTask._id, taskData);
        setTasks((prev) => prev.map((t) => (t._id === editingTask._id ? updated : t)));
        showToast('Task updated successfully!');
        setEditingTask(null);
      } else {
        // Add Mode
        const created = await taskService.createTask(taskData);
        setTasks((prev) => [created, ...prev]);
        showToast('New task added successfully!');
      }
    } catch (err) {
      console.error('Error submitting task:', err);
      showToast('Failed to save task. Try again.', 'error');
    }
  };

  // Quick Toggle complete handler
  const handleToggleComplete = async (id, completed) => {
    try {
      const updated = await taskService.updateTask(id, { completed });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      showToast(completed ? 'Task marked as completed! 🎉' : 'Task marked as pending.');
    } catch (err) {
      console.error('Error toggling complete:', err);
      showToast('Could not update task status.', 'error');
    }
  };

  // Delete task handler
  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id);
        setTasks((prev) => prev.filter((t) => t._id !== id));
        showToast('Task deleted successfully.', 'info');
        // Clear editing if deleted
        if (editingTask && editingTask._id === id) {
          setEditingTask(null);
        }
      } catch (err) {
        console.error('Error deleting task:', err);
        showToast('Failed to delete task.', 'error');
      }
    }
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Set task to edit mode
  const handleStartEdit = (task) => {
    setEditingTask(task);
    // Scroll smoothly to form on mobile devices
    document.getElementById('task-form-container')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filter & Sort Logic
  const filteredTasks = tasks.filter((task) => {
    // 1. Text Search Filter
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Status Filter
    let matchesStatus = true;
    if (filterStatus === 'pending') matchesStatus = !task.completed;
    if (filterStatus === 'completed') matchesStatus = task.completed;

    // 3. Priority Filter
    let matchesPriority = true;
    if (filterPriority !== 'all') matchesPriority = task.priority === filterPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  }).sort((a, b) => {
    // 4. Sorting Logic
    if (sortBy === 'newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    if (sortBy === 'oldest') {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
    
    // Custom Priority weights mapping
    const priorityWeights = { high: 3, medium: 2, low: 1 };
    if (sortBy === 'priority-high') {
      return priorityWeights[b.priority] - priorityWeights[a.priority];
    }
    if (sortBy === 'priority-low') {
      return priorityWeights[a.priority] - priorityWeights[b.priority];
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col font-sans antialiased pb-12">
      {/* Navbar with theme support */}
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 flex flex-col gap-8">
        
        {/* Upper Dashboard Metrics Header */}
        <section id="dashboard" className="w-full">
          <StatsDashboard tasks={tasks} />
        </section>

        {/* Dashboard Split Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Task Creator/Editor (Take 1/3 size) */}
          <div id="task-form-container" className="flex flex-col gap-4">
            <TaskForm 
              onSubmit={handleFormSubmit} 
              editingTask={editingTask} 
              onCancel={handleCancelEdit} 
            />
            
            {/* Environment Indicator / Setup Guide */}
            <div className="glass-panel p-4 rounded-2xl flex gap-3 text-xs text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800/40">
              <Info className="w-5 h-5 text-indigo-500 shrink-0" />
              <div>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Local Setup Tips</span>
                <p className="mt-1 leading-relaxed">
                  TaskFlow backend automatically uses a local `tasks.json` storage file if MongoDB is offline. Connect real MongoDB in your `backend/.env` file.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Search, Filters & Cards Grid (Take 2/3 size) */}
          <div id="tasks" className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Search and filter controls panel */}
            <SearchAndFilter 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              filterPriority={filterPriority}
              setFilterPriority={setFilterPriority}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />

            {/* List/Grid of Tasks */}
            {loading ? (
              // Loading Spinner State
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <RefreshCw className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
                <span className="text-sm font-semibold text-slate-400">Loading your tasks...</span>
              </div>
            ) : filteredTasks.length > 0 ? (
              // Task Grid
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTasks.map((task) => (
                  <div key={task._id} className="h-full">
                    <TaskCard
                      task={task}
                      onToggleComplete={handleToggleComplete}
                      onEdit={handleStartEdit}
                      onDelete={handleDeleteTask}
                    />
                  </div>
                ))}
              </div>
            ) : (
              // Empty State Illustration
              <div className="glass-panel py-16 px-4 rounded-2xl flex flex-col items-center justify-center text-center">
                {/* Stunning Custom inline SVG illustration representing empty taskboards */}
                <svg className="w-24 h-24 text-indigo-500/20 dark:text-indigo-400/10 mb-4 animate-soft-pulse" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="25" y="15" width="50" height="70" rx="10" stroke="currentColor" strokeWidth="4" />
                  <path d="M35 15C35 10 65 10 65 15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="42" cy="38" r="4" fill="currentColor" />
                  <line x1="52" y1="38" x2="68" y2="38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="42" cy="54" r="4" fill="currentColor" />
                  <line x1="52" y1="54" x2="68" y2="54" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="42" cy="70" r="4" fill="currentColor" />
                  <line x1="52" y1="70" x2="68" y2="70" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
                
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 justify-center">
                  No Tasks Found <Sparkles className="w-4 h-4 text-indigo-500" />
                </h3>
                <p className="text-sm text-slate-400 dark:text-slate-500 max-w-sm mt-1 mb-6">
                  {tasks.length === 0 
                    ? "Welcome to TaskFlow! Use the form on the left to add your very first task and start organizing." 
                    : "No tasks match your search or selected filter options. Try adjusting your query or reset filters."}
                </p>
                
                {tasks.length > 0 && (
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setFilterStatus('all');
                      setFilterPriority('all');
                      setSortBy('newest');
                    }}
                    className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:hover:bg-indigo-950/70 dark:text-indigo-400 text-xs font-semibold rounded-xl transition-all"
                  >
                    Reset Filter Queries
                  </button>
                )}
              </div>
            )}

          </div>

        </div>

      </main>

      {/* Floating Toast Notification Containers */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2.5 z-[9999] max-w-sm w-full">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

    </div>
  );
};

export default App;
