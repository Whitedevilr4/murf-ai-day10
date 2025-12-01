# 🎭 START HERE - Improv Battle

Welcome to **Improv Battle** - an AI-powered improv game show!

## 🚀 Quick Start (3 Steps)

### 1. Install Dependencies

**Backend:**
```bash
cd backend
uv sync
cp .env.example .env.local
# Edit .env.local with your API keys
```

**Frontend:**
```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with your LiveKit credentials
```

### 2. Start the Application

**Linux/Mac:**
```bash
chmod +x start_app.sh
./start_app.sh
```

**Windows:**
```cmd
start_app.bat
```

### 3. Play!

Open browser to: **http://localhost:3000**

## 📚 Documentation

- **[README.md](README.md)** - Full project documentation
- **[USAGE.md](USAGE.md)** - How to play guide
- **[QUICK_START_IMPROV.md](QUICK_START_IMPROV.md)** - Quick start guide
- **[IMPROV_BATTLE_README.md](IMPROV_BATTLE_README.md)** - Feature details
- **[FINAL_IMPLEMENTATION.md](FINAL_IMPLEMENTATION.md)** - Technical details

## 🎮 What is This?

An interactive voice game where:
- You face 3 improv scenarios
- An AI host guides you through each round
- You perform using your voice
- The host gives honest, entertaining feedback
- Sessions last 3-5 minutes

## 🎯 Requirements

### API Keys Needed
- **LiveKit** - Voice infrastructure
- **Google Gemini** - AI host brain
- **Deepgram** - Speech-to-text
- **Murf** - Text-to-speech

### System Requirements
- Python 3.10+
- Node.js 18+
- Modern web browser
- Microphone

## 🎪 Game Flow

```
Enter Name → Start → Introduction → 
Round 1 → Feedback → 
Round 2 → Feedback → 
Round 3 → Feedback → 
Summary → Exit
```

## 🎭 Example Scenarios

- Time-travelling tour guide
- Restaurant waiter (escaped food)
- Cursed object return
- Time traveler job interview
- Invisible product support
- Living paintings museum
- Haunted computer tech support
- Interdimensional portal real estate

## 💡 Quick Tips

- **Commit fully** to your character
- **Say "End scene"** when done
- **Have fun** with absurdity
- **Don't take feedback personally**
- **Unmute your microphone**

## 🐛 Troubleshooting

**Services won't start?**
- Check if ports 3000, 7880 are available
- Verify API keys in .env.local files
- Check terminal for error messages

**No audio?**
- Check browser audio permissions
- Verify microphone is working
- Check volume settings

**Host not responding?**
- Verify backend is running
- Check microphone permissions
- Speak clearly and wait

## 📁 Project Structure

```
├── backend/
│   ├── src/agent.py          # Improv host agent
│   └── .env.local            # Backend config
├── frontend/
│   ├── components/app/
│   │   ├── improv-welcome.tsx
│   │   └── improv-session.tsx
│   └── .env.local            # Frontend config
├── start_app.sh              # Linux/Mac start script
├── start_app.bat             # Windows start script
└── README.md                 # Main documentation
```

## 🎬 Ready to Play?

1. Make sure dependencies are installed
2. Configure your .env.local files
3. Run `./start_app.sh` (or `start_app.bat`)
4. Open http://localhost:3000
5. Enter your name
6. Click "START IMPROV BATTLE"
7. Have fun! 🎭

## 🆘 Need Help?

- Check [USAGE.md](USAGE.md) for detailed instructions
- Review [TROUBLESHOOTING](#troubleshooting) section above
- Check browser console (F12) for errors
- Review backend terminal output

---

**Break a leg!** 🎪

*Built with LiveKit Agents SDK*
