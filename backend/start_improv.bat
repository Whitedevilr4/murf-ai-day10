@echo off
REM Start the Improv Battle Agent
echo 🎭 Starting Improv Battle Agent...

REM Activate virtual environment if it exists
if exist ".venv\Scripts\activate.bat" (
    call .venv\Scripts\activate.bat
)

REM Run the improv agent
python src\improv_agent.py dev
