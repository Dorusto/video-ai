#!/bin/bash

echo "🚀 Starting Video AI MVP..."

# Check if uploads directory exists
if [ ! -d "uploads" ]; then
    echo "📁 Creating uploads directory..."
    mkdir -p uploads
fi

# Check if logs directory exists
if [ ! -d "logs" ]; then
    echo "📁 Creating logs directory..."
    mkdir -p logs
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing server dependencies..."
    npm install
fi

if [ ! -d "client/node_modules" ]; then
    echo "📦 Installing client dependencies..."
    cd client && npm install && cd ..
fi

# Build the React app
echo "🔨 Building React app..."
cd client && npm run build && cd ..

# Start the server
echo "🌐 Starting server..."
echo "📊 Health check: http://localhost:5000/api/health"
echo "🎥 Application: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

node server.js
