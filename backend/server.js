const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/todo-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Import models
const Task = require('./models/Task');
const DaySummary = require('./models/DaySummary');

// Routes

// Get all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ dueDate: 1, priority: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get today's tasks
app.get('/api/tasks/today', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasks = await Task.find({
      $or: [
        { dueDate: { $gte: today, $lt: tomorrow } },
        { dueDate: null }
      ]
    }).sort({ completed: 1, priority: -1 });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get task by ID
app.get('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new task
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, description, dueDate, priority, tags } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const task = new Task({
      title,
      description,
      dueDate,
      priority: priority || 'medium',
      tags
    });

    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update task
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { title, description, dueDate, completed, priority, tags } = req.body;
    
    const updateData = {
      title,
      description,
      dueDate,
      completed,
      priority,
      tags,
      updatedAt: new Date()
    };

    if (completed) {
      updateData.completedAt = new Date();
    } else {
      updateData.completedAt = null;
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get completed tasks for a specific date
app.get('/api/tasks/completed/:date', async (req, res) => {
  try {
    const date = new Date(req.params.date);
    date.setHours(0, 0, 0, 0);
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);

    const tasks = await Task.find({
      completed: true,
      completedAt: { $gte: date, $lt: nextDay }
    });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get end-of-day summary
app.get('/api/summary/:date', async (req, res) => {
  try {
    const date = new Date(req.params.date);
    date.setHours(0, 0, 0, 0);

    let summary = await DaySummary.findOne({ date });
    
    if (!summary) {
      summary = {
        date,
        tasksCompleted: 0,
        completedTaskIds: [],
        mood: '',
        notes: ''
      };
    }

    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save end-of-day summary
app.post('/api/summary', async (req, res) => {
  try {
    const { date, tasksCompleted, completedTaskIds, mood, notes } = req.body;
    const summaryDate = new Date(date);
    summaryDate.setHours(0, 0, 0, 0);

    let summary = await DaySummary.findOne({ date: summaryDate });

    if (summary) {
      summary.tasksCompleted = tasksCompleted;
      summary.completedTaskIds = completedTaskIds;
      summary.mood = mood;
      summary.notes = notes;
    } else {
      summary = new DaySummary({
        date: summaryDate,
        tasksCompleted,
        completedTaskIds,
        mood,
        notes
      });
    }

    await summary.save();
    res.json({ message: 'Summary saved', summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
