# 🎭 Quick Start: Improv Battle

## Prerequisites
- Backend dependencies installed (`uv sync` in backend folder)
- Frontend dependencies installed (`npm install` in frontend folder)
- Environment variables configured (`.env.local` files)

## Start the Application

### Option 1: One-Command Start (Easiest)

**Linux/Mac:**
```bash
chmod +x start_app.sh
./start_app.sh
```

**Windows:**
```cmd
start_app.bat
```

This starts everything automatically! Just wait for the services to be ready.

### Option 2: Manual Start (Separate Terminals)

**Terminal 1: Backend (Improv Agent)**
```bash
cd backend
python src/agent.py dev
```

**Terminal 2: Frontend**
```bash
cd frontend
npm run dev
```

## Play the Game

1. **Open Browser**: Navigate to `http://localhost:3000`

2. **Enter Name**: Type your contestant name (or leave blank for "Contestant")

3. **Start**: Click "🎭 START IMPROV BATTLE 🎭"

5. **Play**:
   - Listen to the host's introduction
   - Wait for scenario announcement
   - Speak your improvisation when host says "BEGIN!"
   - Say "End scene" when you're done
   - Listen to host feedback
   - Repeat for 3 rounds

6. **Finish**: Receive your closing summary and performance evaluation

## Tips for Best Experience

- **Commit to the Character**: The host appreciates full commitment
- **Be Creative**: Absurd and unexpected choices get better reactions
- **Speak Clearly**: Say "End scene" clearly to signal you're done
- **Have Fun**: The host gives honest feedback, don't take it too seriously
- **Try Different Styles**: Each playthrough has different scenarios

## Voice Commands

- **"End scene"** - Finish your current improvisation
- **"Stop game"** - Exit the show early
- **Natural speech** - For your improvisation performance

## Troubleshooting

**No audio from host?**
- Check browser audio permissions
- Verify backend agent is running
- Check TTS API credentials in `.env.local`

**Host not responding?**
- Check microphone permissions
- Verify you're unmuted (mic button in UI)
- Check console for errors

**Stuck on a scenario?**
- Say "End scene" clearly
- Wait a moment for host to respond
- Check backend logs for errors

## What to Expect

### Round Structure
Each of the 3 rounds follows this pattern:
1. Host announces scenario (15-30 seconds)
2. You improvise (30-120 seconds)
3. Host gives feedback (15-30 seconds)
4. Move to next round

### Host Personality
- High-energy and entertaining
- Sometimes supportive, sometimes critical
- Always respectful but honest
- Reacts to specific moments in your performance
- Gives varied feedback each time

### Scenarios
You'll face 3 random scenarios from a pool of 8:
- Time travel situations
- Absurd customer service
- Supernatural occurrences
- Awkward social situations

## Example Session (3-5 minutes total)

```
[0:00] Welcome and introduction
[0:30] Round 1 scenario announced
[0:45] You improvise
[1:30] Host feedback
[1:45] Round 2 scenario announced
[2:00] You improvise
[2:45] Host feedback
[3:00] Round 3 scenario announced
[3:15] You improvise
[4:00] Host feedback
[4:15] Closing summary
[4:45] End
```

## Replay

To play again:
1. Complete the current show or click "Exit Show"
2. You'll return to the welcome screen
3. Enter your name and start a new game

---

**Ready? Break a leg! 🎭**
