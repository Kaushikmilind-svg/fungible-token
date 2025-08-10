#!/bin/bash

echo "🪙 Setting up Fungible Token Management System"
echo "=============================================="

# Check prerequisites
if ! command -v cargo &> /dev/null; then
    echo "❌ Rust not found. Please install from: https://rustup.rs/"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ Node.js not found. Please install from: https://nodejs.org/"
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup backend
echo "🦀 Setting up Rust backend..."
cd backend && cargo build
echo "✅ Backend setup complete"
cd ..

# Setup frontend
echo "⚛️ Setting up React frontend..."
cd frontend && npm install
echo "✅ Frontend setup complete"
cd ..

echo "🎉 Setup completed successfully!"
echo "🚀 To start: cd backend && cargo run (Terminal 1)"
echo "🚀 To start: cd frontend && npm start (Terminal 2)"
