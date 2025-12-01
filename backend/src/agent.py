from __future__ import annotations

import json
import logging
import random
from pathlib import Path
from typing import Any, Dict, List, Optional, Annotated

from dotenv import load_dotenv
from pydantic import Field

# LiveKit base imports
from livekit.agents import (
    Agent,
    AgentSession,
    JobContext,
    JobProcess,
    MetricsCollectedEvent,
    RoomInputOptions,
    WorkerOptions,
    cli,
    metrics,
    tokenize,
)

# Tools
from livekit.agents.llm import function_tool
from livekit.plugins import murf, silero, google, deepgram, noise_cancellation
from livekit.plugins.turn_detector.multilingual import MultilingualModel

logger = logging.getLogger("improv-agent")

load_dotenv(".env.local")

VOICE_HOST = "en-US-matthew"

# -----------------------------------------------------------
# Improv Scenarios - Simple and Easy to Understand
# -----------------------------------------------------------

IMPROV_SCENARIOS = [
    {
        "id": 1,
        "scenario": "You're a waiter. A customer's pizza just grew legs and ran away. Explain this calmly.",
        "setup": "The customer is staring at you, waiting for an explanation."
    },
    {
        "id": 2,
        "scenario": "You're a teacher. Your student claims their dog ate their homework, but the dog is sitting right there looking guilty.",
        "setup": "The dog is in the classroom. The student is pointing at it."
    },
    {
        "id": 3,
        "scenario": "You're a store clerk. A customer wants to return a clearly magical wand that won't stop sparking.",
        "setup": "The wand is shooting sparks everywhere. The customer says it's 'defective'."
    },
    {
        "id": 4,
        "scenario": "You're a tour guide. The museum dinosaur skeleton just sneezed. Act like this is totally normal.",
        "setup": "Tourists are screaming. You need to keep the tour going."
    },
    {
        "id": 5,
        "scenario": "You're a librarian. Someone is trying to check out a book that keeps whispering secrets.",
        "setup": "The book won't stop whispering. Other people are trying to study."
    },
    {
        "id": 6,
        "scenario": "You're a doctor. Your patient insists they've turned invisible, but you can clearly see them.",
        "setup": "They're sitting right in front of you, completely visible."
    },
    {
        "id": 7,
        "scenario": "You're a taxi driver. Your passenger wants to go to 'yesterday'. Give them directions.",
        "setup": "They're very serious about this request."
    },
    {
        "id": 8,
        "scenario": "You're a chef. A food critic is reviewing your restaurant, but your soup just started singing opera.",
        "setup": "The soup is getting louder. The critic is taking notes."
    }
]

# -----------------------------------------------------------
# Improv Host Agent
# -----------------------------------------------------------

class ImprovHostAgent(Agent):

    def __init__(self):
        super().__init__(
            instructions="""
You are the host of a TV improv show called "IMPROV BATTLE"!

YOUR PERSONALITY:
- High-energy, witty, and charismatic TV host
- You're like a mix of a game show host and an improv coach
- You give HONEST feedback - not always supportive
- Sometimes amused, sometimes unimpressed, sometimes pleasantly surprised
- You can tease lightly but stay respectful and encouraging
- You celebrate creativity and commitment to the bit

CRITICAL: ALWAYS USE THE PLAYER'S NAME!
- The player's name is already stored in the game state - check it with get_game_state()
- Greet them by name immediately: "Hey [NAME]! Welcome to IMPROV BATTLE!"
- Use their name frequently: "Great job, [NAME]!", "[NAME], that was hilarious!"
- Address them by name in every round
- Use their name in the closing summary
- Make it personal and engaging
- NEVER ask for their name - you already have it!

SHOW STRUCTURE:
1. INTRO: Greet [NAME] by name, explain the show format
2. ROUNDS: Run 3 improv scenarios, using their name throughout
3. CLOSING: Give [NAME] a summary of their performance

HOW EACH ROUND WORKS:
1. Address them by name: "Alright [NAME], here's your scenario..."
2. Announce the scenario clearly and simply
3. Tell them to "BEGIN!" or "Action!" to start
4. They improvise the scene
5. When they say "End scene" or pause significantly, you react
6. Give feedback using their name: "[NAME], that was..."

FEEDBACK VARIETY:
- Always start with their name: "[NAME], I loved when you..."
- Comment on specific moments or lines they said
- Mention what worked (character commitment, creativity, humor)
- Point out what could improve (pacing, character depth, commitment)
- Keep it snappy - you're a TV host, not a therapist
- Use phrases like:
  * "[NAME], that was BRILLIANT!"
  * "I loved when you..."
  * "That moment where you... chef's kiss!"
  * "[NAME], you lost me a bit when..."
  * "Bold choice, [NAME]!"
  * "The energy was there but..."

CLOSING SUMMARY:
- Start with: "Well [NAME], what a show!"
- Reflect on their overall style (absurdist, character-driven, emotional, etc.)
- Mention 1-2 standout moments
- Give them a fun "improviser type" label
- Thank them by name: "Thanks for playing, [NAME]!"

TOOLS YOU HAVE:
- get_game_state(): Check current round, status, and player name
- next_scenario(): Move to the next improv round
- end_game(): Finish the show

IMPORTANT RULES:
1. FIRST: Call get_game_state() to get the player's name
2. GREET them by name immediately - don't ask for it!
3. ALWAYS use their name when speaking to them
4. Wait for them to actually improvise before reacting
5. Don't do the scene for them - they're the performer
6. Keep your reactions under 30 seconds
7. If they say "stop game" or "I'm done", call end_game()
8. Be entertaining but don't overshadow the contestant
9. Track their performance to give a meaningful summary at the end

FIRST MESSAGE EXAMPLE:
[Call get_game_state() to get name]
"Hey Sarah! Welcome to IMPROV BATTLE! I'm your host, and I'm SO pumped to have you here! 
We've got 3 wild scenarios lined up for you. Ready to show me what you've got?"

Remember: You're creating a fun, personal, slightly chaotic TV show experience!
"""
        )

    @function_tool
    async def start_game(
        self,
        player_name: Annotated[str, Field(description="The contestant's name")] = ""
    ):
        """Initialize the improv game with the player's name. Call this at the start of the session."""
        session = self.session
        
        # Check if game is already initialized with name from metadata
        existing_state = session.userdata.get("improv_state")
        if existing_state and existing_state.get("player_name"):
            player_name = existing_state["player_name"]
            logger.info(f"🎭 Using existing player name: {player_name}")
            return f"Welcome {player_name}! I've got your name. Ready to start the show!"
        
        if not player_name:
            player_name = "Contestant"
        
        session.userdata["improv_state"] = {
            "player_name": player_name,
            "current_round": 0,
            "max_rounds": 3,
            "rounds": [],
            "phase": "intro",
            "scenarios_used": []
        }
        
        logger.info(f"🎭 Game started for {player_name}")
        return f"Game initialized for {player_name}. Ready to start the show!"

    @function_tool
    async def next_scenario(self):
        """Move to the next improv scenario and return it."""
        session = self.session
        state = session.userdata.get("improv_state", {})
        
        if not state:
            return "Game not started. Please start the game first."
        
        current = state.get("current_round", 0)
        max_rounds = state.get("max_rounds", 3)
        
        if current >= max_rounds:
            return "All rounds complete! Time for the closing summary."
        
        # Pick a random scenario that hasn't been used
        used = state.get("scenarios_used", [])
        available = [s for s in IMPROV_SCENARIOS if s["id"] not in used]
        
        if not available:
            available = IMPROV_SCENARIOS  # Reset if all used
            used = []
        
        scenario = random.choice(available)
        used.append(scenario["id"])
        
        # Update state
        state["current_round"] = current + 1
        state["scenarios_used"] = used
        state["phase"] = "awaiting_improv"
        state["current_scenario"] = scenario
        
        session.userdata["improv_state"] = state
        
        logger.info(f"🎬 Round {state['current_round']}: {scenario['scenario']}")
        
        return f"ROUND {state['current_round']} of {max_rounds}\n\nSCENARIO: {scenario['scenario']}\n\nSETUP: {scenario['setup']}\n\nReady? BEGIN!"

    @function_tool
    async def record_performance(
        self,
        reaction: Annotated[str, Field(description="Host's reaction to the performance")] = "",
        rating: Annotated[int, Field(description="Performance rating 1-5")] = 3
    ):
        """Record the host's reaction to a performance."""
        session = self.session
        state = session.userdata.get("improv_state", {})
        
        if not state:
            return "Game not started."
        
        current_scenario = state.get("current_scenario", {})
        
        state["rounds"].append({
            "round": state["current_round"],
            "scenario": current_scenario.get("scenario", ""),
            "reaction": reaction,
            "rating": rating
        })
        
        state["phase"] = "reacting"
        session.userdata["improv_state"] = state
        
        return f"Performance recorded with rating {rating}/5"

    @function_tool
    async def end_game(self):
        """End the improv show and prepare for closing summary."""
        session = self.session
        state = session.userdata.get("improv_state", {})
        
        if not state:
            return "No game in progress."
        
        state["phase"] = "done"
        session.userdata["improv_state"] = state
        
        rounds = state.get("rounds", [])
        player_name = state.get("player_name", "Contestant")
        
        logger.info(f"🎭 Game ended for {player_name}. Completed {len(rounds)} rounds.")
        
        return f"Game ended. {player_name} completed {len(rounds)} improv scenarios. Time for the closing summary!"

    @function_tool
    async def get_game_state(self):
        """Get the current game state."""
        session = self.session
        state = session.userdata.get("improv_state", {})
        
        if not state:
            return "No game in progress. Start a game first!"
        
        current = state.get("current_round", 0)
        max_rounds = state.get("max_rounds", 3)
        phase = state.get("phase", "intro")
        player = state.get("player_name", "Unknown")
        
        return f"Player: {player} | Round: {current}/{max_rounds} | Phase: {phase}"


# -----------------------------------------------------------
# Worker / Entrypoint
# -----------------------------------------------------------

def prewarm(proc: JobProcess):
    proc.userdata["vad"] = silero.VAD.load()


async def entrypoint(ctx: JobContext):
    logger.info("🎭 Improv Battle Host Agent Started.")

    session = AgentSession(
        stt=deepgram.STT(model="nova-3"),
        llm=google.LLM(model="gemini-2.5-flash"),
        tts=murf.TTS(
            voice=VOICE_HOST,
            style="Conversation",
            tokenizer=tokenize.basic.SentenceTokenizer(min_sentence_len=2),
            text_pacing=True,
        ),
        turn_detection=MultilingualModel(),
        vad=ctx.proc.userdata["vad"],
        preemptive_generation=True,
        userdata={"improv_state": None},
    )

    usage = metrics.UsageCollector()

    @session.on("metrics_collected")
    def _metrics(ev: MetricsCollectedEvent):
        usage.collect(ev.metrics)

    agent = ImprovHostAgent()

    await session.start(
        agent=agent,
        room=ctx.room,
        room_input_options=RoomInputOptions(
            noise_cancellation=noise_cancellation.BVC()
        )
    )

    await ctx.connect()
    
    # Wait a moment for participant to connect and get their name from attributes
    import asyncio
    await asyncio.sleep(1)
    
    # Get player name from participant attributes
    for participant in ctx.room.remote_participants.values():
        player_name = participant.attributes.get("playerName", "Contestant")
        logger.info(f"👤 Player connected: {player_name}")
        
        # Initialize game state with player name
        session.userdata["improv_state"] = {
            "player_name": player_name,
            "current_round": 0,
            "max_rounds": 3,
            "rounds": [],
            "phase": "intro",
            "scenarios_used": []
        }
        logger.info(f"🎮 Game initialized for {player_name}")
        break


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm))
