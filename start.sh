#!/bin/bash

echo "�� Starting Fungible Token Management System..."
echo "================================================"

# Check if Rust is installed
if ! command -v cargo &> /dev/null; then
    echo "❌ Rust is not installed. Please install Rust first:"
    echo "   Visit: https://rustup.rs/"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first:"
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Dependencies check passed!"
echo ""

# Function to cleanup background processes
cleanup() {
    echo ""
    echo "🛑 Shutting down services..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

echo "🔧 Starting Backend (Rust)..."
cd backend
cargo build --release &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

echo "🎨 Starting Frontend (React)..."
cd ../frontend
npm install
npm start &
FRONTEND_PID=$!

echo ""
echo "🎉 Services are starting up!"
echo "================================================"
echo "📚 Backend API: http://localhost:8080"
echo "🎨 Frontend App: http://localhost:3000"
echo "👑 Admin ID: admin"
echo "🎁 New users get: 100 EDU on registration"
echo ""
echo "💡 Press Ctrl+C to stop all services"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
