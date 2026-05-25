import axios from 'axios';

// Get backend API URL dynamically based on environment
// For local development on laptop, defaults to localhost:5000
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  // Get all tasks
  getTasks: async () => {
    const response = await api.get('/tasks');
    return response.data;
  },

  // Create a new task
  createTask: async (taskData) => {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  // Update a task (edit or toggle completion)
  updateTask: async (id, updateData) => {
    const response = await api.put(`/tasks/${id}`, updateData);
    return response.data;
  },

  // Delete a task
  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  // Server health check
  checkHealth: async () => {
    const response = await api.get('/health');
    return response.data;
  }
};

export default api;
