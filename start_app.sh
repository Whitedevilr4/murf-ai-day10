#!/bin/bash

echo "🎭 Starting Improv Battle Application..."
echo ""
echo "Starting services:"
echo "  1. LiveKit Server (dev mode)"
echo "  2. Improv Battle Agent (backend)"
echo "  3. Frontend (Next.js)"
echo ""

# Start all services in background
echo "▶️  Starting LiveKit Server..."
livekit-server --dev &
LIVEKIT_PID=$!

echo "▶️  Starting Improv Battle Agent..."
(cd backend && uv run python src/agent.py dev) &
AGENT_PID=$!

echo "▶️  Starting Frontend..."
(cd frontend && pnpm dev) &
FRONTEND_PID=$!

echo ""
echo "✅ All services started!"
echo ""
echo "🌐 Open your browser to: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping all services..."
    kill $LIVEKIT_PID $AGENT_PID $FRONTEND_PID 2>/dev/null
    echo "✅ All services stopped"
    exit 0
}

# Trap Ctrl+C and call cleanup
trap cleanup INT TERM

# Wait for all background jobs
wait