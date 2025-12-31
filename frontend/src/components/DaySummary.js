import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './DaySummary.css';

function DaySummary({ tasks }) {
  const [completedTasks, setCompletedTasks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [mood, setMood] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchCompletedTasks();
    fetchSummary();
  }, [selectedDate]);

  const fetchCompletedTasks = async () => {
    try {
      const response = await axios.get(`/api/tasks/completed/${selectedDate}`);
      setCompletedTasks(response.data);
    } catch (error) {
      console.error('Error fetching completed tasks:', error);
    }
  };

  const fetchSummary = async () => {
    try {
      const response = await axios.get(`/api/summary/${selectedDate}`);
      setSummary(response.data);
      setMood(response.data.mood || '');
      setNotes(response.data.notes || '');
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  };

  const handleSaveSummary = async () => {
    try {
      await axios.post('/api/summary', {
        date: selectedDate,
        tasksCompleted: completedTasks.length,
        completedTaskIds: completedTasks.map(t => t._id),
        mood,
        notes
      });
      alert('Summary saved!');
    } catch (error) {
      console.error('Error saving summary:', error);
    }
  };

  const moodEmojis = {
    great: '😄',
    good: '😊',
    okay: '😐',
    bad: '😞',
    terrible: '😢'
  };

  return (
    <div className="day-summary">
      <h2>End-of-Day Summary</h2>
      
      <div className="summary-controls">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      <div className="summary-card">
        <div className="summary-stat">
          <h3>Tasks Completed</h3>
          <div className="stat-value">{completedTasks.length}</div>
        </div>

        <div className="completed-tasks">
          <h3>✅ Completed Tasks</h3>
          {completedTasks.length === 0 ? (
            <p>No tasks completed today</p>
          ) : (
            <ul>
              {completedTasks.map(task => (
                <li key={task._id}>{task.title}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="mood-section">
          <label>How was your day?</label>
          <div className="mood-buttons">
            {Object.entries(moodEmojis).map(([key, emoji]) => (
              <button
                key={key}
                className={`mood-btn ${mood === key ? 'active' : ''}`}
                onClick={() => setMood(key)}
                title={key}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        <div className="notes-section">
          <label>Reflections & Notes</label>
          <textarea
            placeholder="What did you accomplish today? Any wins or challenges?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="5"
          />
        </div>

        <button className="save-summary-btn" onClick={handleSaveSummary}>
          Save Summary
        </button>
      </div>
    </div>
  );
}

export default DaySummary;
