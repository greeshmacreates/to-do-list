# Interactive To-Do List with End-of-Day Tracking

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing daily tasks with end-of-day progress tracking and reflections.

## Features

✨ **Task Management**
- Create, edit, delete, and mark tasks complete/incomplete
- Set due dates, priorities (low/medium/high), and tags
- View today's tasks or all tasks
- Real-time task status updates

📊 **End-of-Day Tracking**
- View completed tasks for the day
- Mood tracking (great, good, okay, bad, terrible)
- Write daily reflections and notes
- Auto-save daily summaries

🎨 **User Interface**
- Modern, responsive design
- Beautiful gradient styling
- Mobile-friendly layout
- Smooth animations and transitions

## Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB (Mongoose ODM)
- RESTful API

**Frontend:**
- React 18
- Axios (HTTP client)
- CSS3 with modern styling

## Project Structure

```
to-do/
├── backend/
│   ├── models/
│   │   ├── Task.js
│   │   └── DaySummary.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskList.js
│   │   │   └── DaySummary.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/todo-db
   NODE_ENV=development
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/today` - Get today's tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/completed/:date` - Get completed tasks for a date

### Summaries
- `GET /api/summary/:date` - Get end-of-day summary
- `POST /api/summary` - Save end-of-day summary

### Health
- `GET /api/health` - Health check

## Usage

1. **Add a Task**: Fill out the form with title, description, due date, priority, and tags
2. **Complete a Task**: Check the checkbox next to the task
3. **Edit a Task**: Click Edit button and modify the details
4. **View Summary**: Switch to the "Summary" tab to see daily stats
5. **Track Mood**: Select your mood and add reflections at end of day
6. **Save Summary**: Click "Save Summary" to store your daily progress

## Future Enhancements

- User authentication & multi-user support
- Recurring tasks
- Notifications/reminders
- Data export (CSV, PDF)
- Dark mode
- Calendar view
- Task categories
- Productivity analytics
- Cloud sync

## License

MIT License

---

Built with ❤️ using MERN stack
