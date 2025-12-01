# 🎭 Improv Battle - AI Game Show Host

An interactive voice-based improv game show where you face off against an AI host in improvisation scenarios and receive honest, entertaining feedback.

## 🎪 What is Improv Battle?

Improv Battle is a single-player game show experience where:
- An AI host guides you through 3 improvisation scenarios
- You perform each scenario using your voice
- The host reacts with varied, realistic feedback
- You receive a personalized performance summary at the end

## ✨ Features

- **Voice-First Experience**: Speak your improvisations naturally
- **AI Host Personality**: High-energy, witty, and honest feedback
- **8 Diverse Scenarios**: Random selection ensures replayability
- **Varied Reactions**: Sometimes supportive, sometimes critical, always entertaining
- **Visual Feedback**: Animated speaking indicators and game state displays
- **3-5 Minute Sessions**: Quick, engaging gameplay

## 🚀 Quick Start

### Prerequisites

- Python 3.10+ with `uv` package manager
- Node.js 18+ with npm/pnpm
- LiveKit account and credentials
- API keys for:
  - Google Gemini (LLM)
  - Deepgram (Speech-to-Text)
  - Murf (Text-to-Speech)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd <repository-name>
```

2. **Backend Setup**
```bash
cd backend
uv sync
cp .env.example .env.local
# Edit .env.local with your API keys
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with your LiveKit credentials
```

### Running the Application

#### Option 1: One-Command Start (Recommended)

**Linux/Mac:**
```bash
chmod +x start_app.sh
./start_app.sh
```

**Windows:**
```cmd
start_app.bat
```

This will start:
- LiveKit Server (dev mode)
- Improv Battle Agent (backend)
- Frontend (Next.js)

#### Option 2: Manual Start (Separate Terminals)

**Terminal 1 - Backend:**
```bash
cd backend
python src/agent.py dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Open Browser:**
Navigate to `http://localhost:3000`

## 🎮 How to Play

1. **Enter Your Name**: Type your contestant name on the welcome screen
2. **Start the Show**: Click "START IMPROV BATTLE"
3. **Listen**: The host will introduce the show and announce scenarios
4. **Perform**: Speak your improvisation when the host says "BEGIN!"
5. **End Scene**: Say "End scene" when you're finished
6. **Feedback**: Listen to the host's reaction
7. **Repeat**: Complete 3 rounds
8. **Summary**: Receive your final performance evaluation

## 🎭 Example Scenarios

- Time-travelling tour guide explaining smartphones to someone from the 1800s
- Restaurant waiter explaining that the customer's order escaped the kitchen
- Customer returning an obviously cursed object to a skeptical shop owner
- Job interviewer realizing the candidate is a time traveler from the future
- Customer service agent for invisible products
- Museum tour guide when paintings come to life
- Tech support for a "haunted" computer
- Real estate agent with an interdimensional portal in the basement

## 🎤 Voice Commands

- **"End scene"** - Finish your current improvisation
- **"Stop game"** - Exit the show early
- **Natural speech** - For your improvisation performance

## 🏗️ Project Structure

```
├── backend/
│   ├── src/
│   │   └── agent.py          # Main improv host agent
│   ├── .env.example          # Environment variables template
│   └── pyproject.toml        # Python dependencies
├── frontend/
│   ├── components/
│   │   └── app/
│   │       ├── improv-welcome.tsx    # Welcome screen
│   │       └── improv-session.tsx    # Game interface
│   ├── app-config.ts         # App configuration
│   └── package.json          # Node dependencies
└── README.md                 # This file
```

## 🛠️ Technology Stack

### Backend
- **Python 3.10+** with `uv` package manager
- **LiveKit Agents SDK** for voice interaction
- **Google Gemini 2.5 Flash** for LLM
- **Deepgram Nova-3** for speech-to-text
- **Murf TTS** for text-to-speech
- **Silero VAD** for voice activity detection

### Frontend
- **Next.js 14** with React 18
- **TypeScript** for type safety
- **LiveKit Components React** for voice UI
- **Framer Motion** for animations
- **Tailwind CSS** for styling

## 🎨 UI Features

- **Animated Speaking Indicators**: Visual feedback when host or player is speaking
- **Round Counter**: Track progress through 3 rounds
- **Phase Indicators**: Clear display of game state (intro, scenario, feedback, done)
- **Microphone Controls**: Easy mute/unmute functionality
- **Gradient Theme**: Purple/pink gradient for energetic feel

## 📝 Configuration

### Backend Environment Variables

Create `backend/.env.local`:
```env
LIVEKIT_URL=wss://your-livekit-url
LIVEKIT_API_KEY=your-api-key
LIVEKIT_API_SECRET=your-api-secret
GOOGLE_API_KEY=your-gemini-key
DEEPGRAM_API_KEY=your-deepgram-key
MURF_API_KEY=your-murf-key
```

### Frontend Environment Variables

Create `frontend/.env.local`:
```env
LIVEKIT_URL=wss://your-livekit-url
LIVEKIT_API_KEY=your-api-key
LIVEKIT_API_SECRET=your-api-secret
```

## 🎯 Game State Management

The backend maintains game state per session:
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

## 🎪 Host Personality

The AI host is designed to be:
- **High-energy**: Enthusiastic and engaging
- **Witty**: Quick with jokes and observations
- **Honest**: Doesn't sugarcoat feedback
- **Varied**: Reactions change based on performance
- **Respectful**: Never mean or abusive
- **Entertaining**: Keeps the show fun

## 🐛 Troubleshooting

**No audio from host?**
- Check browser audio permissions
- Verify backend agent is running
- Check TTS API credentials

**Host not responding?**
- Check microphone permissions
- Verify you're unmuted
- Check console for errors

**Scenarios not advancing?**
- Say "End scene" clearly
- Wait for host to respond
- Check backend logs

## 📚 Additional Documentation

- [Detailed Feature Documentation](IMPROV_BATTLE_README.md)
- [Implementation Details](challenges/Day%2010%20Implementation.md)
- [Quick Start Guide](QUICK_START_IMPROV.md)

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your own use.

## 📄 License

See LICENSE file for details.

## 🎉 Have Fun!

Break a leg! 🎭

---

**Built with LiveKit Agents SDK**
