@echo off
echo 🎭 Starting Improv Battle Application...
echo.
echo Starting services:
echo   1. LiveKit Server (dev mode)
echo   2. Improv Battle Agent (backend)
echo   3. Frontend (Next.js)
echo.

REM Start LiveKit Server
echo ▶️  Starting LiveKit Server...
start "LiveKit Server" cmd /k "livekit-server --dev"

REM Wait a moment for LiveKit to start
timeout /t 2 /nobreak >nul

REM Start Backend Agent
echo ▶️  Starting Improv Battle Agent...
start "Improv Agent" cmd /k "cd backend && uv run python src/agent.py dev"

REM Wait a moment for agent to start
timeout /t 2 /nobreak >nul

REM Start Frontend
echo ▶️  Starting Frontend...
start "Frontend" cmd /k "cd frontend && pnpm dev"

echo.
echo ✅ All services started in separate windows!
echo.
echo 🌐 Open your browser to: http://localhost:3000
echo.
echo Close the individual windows to stop services
echo.
pause
