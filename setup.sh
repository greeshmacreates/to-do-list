#!/bin/bash

echo "========================================"
echo "To-Do App - Quick Start"
echo "========================================"
echo ""
echo "Installing backend dependencies..."
cd backend
npm install
echo ""
echo "Installing frontend dependencies..."
cd ../frontend
npm install
cd ..
echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To start the app:"
echo "1. Open a terminal and run: cd backend && npm run dev"
echo "2. Open another terminal and run: cd frontend && npm start"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo ""
echo "Make sure MongoDB is running before starting the backend!"
echo ""
