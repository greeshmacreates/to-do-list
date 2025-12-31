import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import DaySummary from './components/DaySummary';

function App() {
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState('today'); // 'today', 'all', 'summary'
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchTasks();
  }, [view]);

  const fetchTasks = async () => {
    try {
      const endpoint = view === 'all' ? '/api/tasks' : '/api/tasks/today';
      const response = await axios.get(endpoint);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const response = await axios.post('/api/tasks', taskData);
      setTasks([...tasks, response.data]);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleUpdateTask = async (id, updatedData) => {
    try {
      const response = await axios.put(`/api/tasks/${id}`, updatedData);
      setTasks(tasks.map(t => t._id === id ? response.data : t));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 My To-Do List</h1>
        <nav className="nav">
          <button className={view === 'today' ? 'active' : ''} onClick={() => setView('today')}>Today</button>
          <button className={view === 'all' ? 'active' : ''} onClick={() => setView('all')}>All Tasks</button>
          <button className={view === 'summary' ? 'active' : ''} onClick={() => setView('summary')}>Summary</button>
        </nav>
      </header>

      <main className="app-main">
        {view === 'today' && (
          <div className="today-view">
            <TaskForm onAdd={handleAddTask} />
            <TaskList tasks={tasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
          </div>
        )}
        
        {view === 'all' && (
          <div className="all-tasks-view">
            <TaskList tasks={tasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
          </div>
        )}

        {view === 'summary' && (
          <DaySummary selectedDate={selectedDate} setSelectedDate={setSelectedDate} tasks={tasks} />
        )}
      </main>

      <footer className="app-footer">
        <p>✨ Made with love to help you stay organized ✨</p>
        <p className="footer-text">Keep track of your daily progress and celebrate your wins! 🌸</p>
      </footer>
    </div>
  );
}

export default App;
