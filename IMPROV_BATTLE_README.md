# 🎭 Improv Battle - AI Game Show Host

A single-player improv game show where an AI host guides you through improvisation scenarios and provides honest, entertaining feedback.

## Features

### ✨ Core Functionality

- **Mode Selection**: Choose between Voice Shopping or Improv Battle from the main screen
- **Player Registration**: Enter your name before starting the show
- **3 Improv Rounds**: Face 3 randomly selected improv scenarios
- **AI Host Personality**: High-energy, witty host with varied reactions
- **Honest Feedback**: Mix of supportive, constructive, and playfully critical responses
- **Closing Summary**: Personalized performance summary at the end

### 🎬 Game Flow

1. **Welcome Screen**: Enter your contestant name
2. **Introduction**: Host welcomes you and explains the format
3. **Round 1-3**: Each round includes:
   - Scenario announcement
   - Your improvisation performance
   - Host reaction and feedback
4. **Closing**: Summary of your performance style and standout moments

### 🎪 Improv Scenarios

The game includes 8 diverse scenarios:

1. Time-travelling tour guide explaining smartphones to someone from the 1800s
2. Restaurant waiter explaining that the customer's order escaped the kitchen
3. Customer returning a cursed object to a skeptical shop owner
4. Job interviewer realizing the candidate is a time traveler
5. Customer service for invisible products
6. Museum tour guide when paintings come to life
7. Tech support for a "haunted" computer
8. Real estate agent with an interdimensional portal in the basement

### 🎤 How to Play

1. **Start**: Click "Start Improv Battle" from mode selection
2. **Enter Name**: Type your contestant name
3. **Listen**: The host will announce each scenario
4. **Perform**: Speak your improvisation out loud
5. **End Scene**: Say "End scene" when you're finished
6. **Feedback**: Listen to the host's reaction
7. **Repeat**: Continue for 3 rounds
8. **Summary**: Receive your final performance evaluation

### 🎯 Host Feedback Styles

The AI host varies feedback between:

- **Enthusiastic**: "That was BRILLIANT! The way you..."
- **Constructive**: "Interesting choice, but you could have..."
- **Playfully Critical**: "That was... a choice. Let's see if you can top it."
- **Surprised**: "Okay, I did NOT see that coming!"

### 🛠️ Technical Implementation

#### Backend (Python)

**File**: `backend/src/improv_agent.py`

**Key Components**:
- `ImprovHostAgent`: Main agent class with host personality
- `IMPROV_SCENARIOS`: List of 8 improv scenarios
- Function tools:
  - `start_game(player_name)`: Initialize game state
  - `next_scenario()`: Load next improv round
  - `record_performance(reaction, rating)`: Save feedback
  - `end_game()`: Finish and prepare summary
  - `get_game_state()`: Check current status

**Game State Structure**:
```python
{
    "player_name": str,
    "current_round": int,
    "max_rounds": 3,
    "rounds": [],
    "phase": "intro" | "awaiting_improv" | "reacting" | "done",
    "scenarios_used": [],
    "current_scenario": {}
}
```

#### Frontend (React/TypeScript)

**Files**:
- `frontend/components/app/mode-selector.tsx`: Choose between shopping/improv
- `frontend/components/app/improv-welcome.tsx`: Player name entry screen
- `frontend/components/app/improv-session.tsx`: Main game interface
- `frontend/components/app/view-controller.tsx`: Route between modes

**Features**:
- Animated speaking indicators for host and player
- Round counter display
- Game phase indicators (intro, scenario, feedback, done)
- Microphone controls
- Visual feedback with gradient backgrounds

### 🚀 Running the Improv Agent

#### Option 1: Using the start script (Linux/Mac)
```bash
cd backend
chmod +x start_improv.sh
./start_improv.sh
```

#### Option 2: Using the start script (Windows)
```cmd
cd backend
start_improv.bat
```

#### Option 3: Direct Python command
```bash
cd backend
python src/improv_agent.py dev
```

### 🎨 UI Design

**Color Scheme**:
- Primary: Purple to Pink gradient
- Accents: Red, Yellow, Green for different states
- Background: Dark purple/pink gradient

**Visual Elements**:
- 🎭 Host avatar with pulsing animation when speaking
- 🎤 Player avatar with pulsing animation when performing
- Round counter badge
- Phase-specific status cards
- Animated transitions between screens

### 📝 Voice Commands

**During Game**:
- "End scene" - Finish your current improvisation
- "Stop game" - Exit the show early
- Natural speech for improvisation

### 🔧 Configuration

The improv agent uses the same configuration as the shopping agent:

**Environment Variables** (`.env.local`):
- LiveKit credentials
- Google Gemini API key
- Deepgram API key
- Murf TTS API key

**Voice Settings**:
- Voice: `en-US-matthew`
- Style: Conversation
- Model: Gemini 2.5 Flash

### 🎯 Design Decisions

1. **3 Rounds**: Keeps the experience engaging without being too long
2. **Random Scenarios**: Ensures variety and replayability
3. **Honest Feedback**: More entertaining than always-positive responses
4. **Visual Indicators**: Clear feedback on who's speaking
5. **Easy Exit**: "Stop game" command for user control
6. **Separate Mode**: Doesn't interfere with shopping functionality

### 🔄 State Management

The game tracks:
- Current round number (1-3)
- Used scenarios (prevents repeats)
- Player name
- Game phase (intro → scenario → feedback → done)
- Performance history for final summary

### 🎪 Host Personality Traits

- **High-energy**: Enthusiastic and engaging
- **Witty**: Quick with jokes and observations
- **Honest**: Doesn't sugarcoat feedback
- **Varied**: Reactions change based on performance
- **Respectful**: Never mean or abusive
- **Entertaining**: Keeps the show fun

### 📊 Performance Tracking

The host tracks:
- Commitment to character
- Creativity and originality
- Pacing and timing
- Emotional range
- Specific memorable moments

### 🎬 Example Game Flow

```
HOST: "Welcome to IMPROV BATTLE! I'm your host..."
PLAYER: [Listens]
HOST: "ROUND 1 of 3. You are a time-travelling tour guide..."
PLAYER: "Well hello there, good sir! This magical device..."
PLAYER: "End scene"
HOST: "I loved the commitment! The accent was chef's kiss..."
HOST: "ROUND 2 of 3. You are a restaurant waiter..."
[continues for 3 rounds]
HOST: "You're definitely an absurdist improviser! That moment when..."
```

### 🐛 Troubleshooting

**Issue**: Host not responding
- Check microphone permissions
- Verify backend agent is running
- Check console for errors

**Issue**: Scenarios not advancing
- Say "End scene" clearly
- Check game state in console logs
- Restart if stuck

**Issue**: No audio from host
- Check browser audio permissions
- Verify TTS API credentials
- Check volume settings

### 🚀 Future Enhancements

Possible additions:
- More scenarios (currently 8)
- Difficulty levels
- Multiplayer mode
- Performance scoring system
- Scenario categories
- Custom scenario creation
- Performance replay

### 📄 License

Same as the main project.

---

**Have fun improvising! 🎭🎪**
