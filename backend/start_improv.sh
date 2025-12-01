#!/bin/bash

# Start the Improv Battle Agent
echo "🎭 Starting Improv Battle Agent..."

# Activate virtual environment if it exists
if [ -d ".venv" ]; then
    source .venv/bin/activate
fi

# Run the improv agent
python src/improv_agent.py dev
