#!/usr/bin/env bash
set -e

echo "Installing backend dependencies..."
cd "$(dirname "$0")/backend"
npm install

echo "Installing frontend dependencies..."
cd ../frontend
npm install

echo
echo "Setup completed successfully."
echo "Start backend:  cd backend && npm run dev"
echo "Start frontend: cd frontend && npm start"
