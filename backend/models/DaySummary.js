const mongoose = require('mongoose');

const daySummarySchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    unique: true
  },
  tasksCompleted: {
    type: Number,
    default: 0
  },
  completedTaskIds: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'Task',
    default: []
  },
  mood: {
    type: String,
    enum: ['great', 'good', 'okay', 'bad', 'terrible', ''],
    default: ''
  },
  notes: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('DaySummary', daySummarySchema);
