import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db/database.js';
import taskRoutes from './routes/tasks.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TaskFlow API is running smoothly' });
});

// Root endpoint message
app.get('/', (req, res) => {
  res.send('Welcome to the TaskFlow API server.');
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// Connect database and start server
const startServer = async () => {
  // Try to connect to DB (Mongoose or fallback to Local JSON)
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`🚀 TaskFlow Backend Server is running on port ${PORT}`);
    console.log(`👉 API endpoint: http://localhost:${PORT}/api/tasks`);
  });
};

startServer();
