import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JSON_DB_PATH = path.join(__dirname, '..', 'tasks.json');

// Helper to check if MongoDB URI is provided
const isMongoConfigured = () => {
  return process.env.MONGODB_URI && process.env.MONGODB_URI.trim() !== '';
};

// Initialize MongoDB Connection
export const connectDB = async () => {
  if (isMongoConfigured()) {
    try {
      console.log('🔄 Connecting to MongoDB...');
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('✅ MongoDB connected successfully!');
      return true;
    } catch (err) {
      console.error('❌ MongoDB Connection Error:', err.message);
      console.log('⚠️ Falling back to Local JSON database...');
      return false;
    }
  } else {
    console.log('ℹ️ No MONGODB_URI found. Using Local JSON database (tasks.json)');
    // Initialize file if not exists
    if (!fs.existsSync(JSON_DB_PATH)) {
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify([], null, 2));
    }
    return false;
  }
};

// Helper for local JSON database operations
const jsonDB = {
  read: () => {
    try {
      if (!fs.existsSync(JSON_DB_PATH)) {
        fs.writeFileSync(JSON_DB_PATH, JSON.stringify([], null, 2));
        return [];
      }
      const data = fs.readFileSync(JSON_DB_PATH, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading JSON DB:', err);
      return [];
    }
  },
  write: (data) => {
    try {
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2));
    } catch (err) {
      console.error('Error writing to JSON DB:', err);
    }
  }
};

// --- MOCK MONGOOSE MODEL FOR FALLBACK ---
// We define a wrapper that mirrors standard Mongoose model operations
// so that our routes can write standard mongoose code!

// Standard MongoDB Schema definition for Mongoose
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

let MongoTaskModel;
if (mongoose.models.Task) {
  MongoTaskModel = mongoose.models.Task;
} else {
  MongoTaskModel = mongoose.model('Task', taskSchema);
}

// Generate a valid 24-character hexadecimal MongoDB-like ObjectId string
const generateId = () => {
  const hex = '0123456789abcdef';
  let id = '';
  for (let i = 0; i < 24; i++) {
    id += hex[Math.floor(Math.random() * 16)];
  }
  return id;
};

export const Task = {
  find: async (query = {}) => {
    if (isMongoConfigured() && mongoose.connection.readyState === 1) {
      return MongoTaskModel.find(query).sort({ createdAt: -1 });
    } else {
      let tasks = jsonDB.read();
      // Simple filtering if needed (e.g. { completed: true })
      Object.keys(query).forEach(key => {
        tasks = tasks.filter(t => t[key] === query[key]);
      });
      // Sort newest first
      return tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  },

  findById: async (id) => {
    if (isMongoConfigured() && mongoose.connection.readyState === 1) {
      return MongoTaskModel.findById(id);
    } else {
      const tasks = jsonDB.read();
      const task = tasks.find(t => t._id === id);
      return task || null;
    }
  },

  create: async (taskData) => {
    if (isMongoConfigured() && mongoose.connection.readyState === 1) {
      return MongoTaskModel.create(taskData);
    } else {
      const tasks = jsonDB.read();
      const newTask = {
        _id: generateId(),
        title: taskData.title,
        description: taskData.description || '',
        priority: taskData.priority || 'medium',
        completed: taskData.completed || false,
        createdAt: new Date().toISOString()
      };
      tasks.push(newTask);
      jsonDB.write(tasks);
      return newTask;
    }
  },

  findByIdAndUpdate: async (id, updateData, options = {}) => {
    if (isMongoConfigured() && mongoose.connection.readyState === 1) {
      return MongoTaskModel.findByIdAndUpdate(id, updateData, options);
    } else {
      const tasks = jsonDB.read();
      const taskIndex = tasks.findIndex(t => t._id === id);
      if (taskIndex === -1) return null;

      // Update values
      const updatedTask = {
        ...tasks[taskIndex],
        ...updateData
      };
      // Prevent id overwrite
      updatedTask._id = id;

      tasks[taskIndex] = updatedTask;
      jsonDB.write(tasks);
      return updatedTask;
    }
  },

  findByIdAndDelete: async (id) => {
    if (isMongoConfigured() && mongoose.connection.readyState === 1) {
      return MongoTaskModel.findByIdAndDelete(id);
    } else {
      const tasks = jsonDB.read();
      const taskToDelete = tasks.find(t => t._id === id);
      if (!taskToDelete) return null;

      const filteredTasks = tasks.filter(t => t._id !== id);
      jsonDB.write(filteredTasks);
      return taskToDelete;
    }
  }
};
