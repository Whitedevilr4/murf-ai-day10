'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/livekit/button';

interface ImprovWelcomeProps {
  onStart: (playerName: string) => void;
}

export function ImprovWelcome({ onStart }: ImprovWelcomeProps) {
  const [playerName, setPlayerName] = useState('');

  const handleStart = () => {
    const name = playerName.trim() || 'Contestant';
    onStart(name);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && playerName.trim()) {
      handleStart();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-2xl w-full p-12"
      >
        {/* Title */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            IMPROV BATTLE
          </h1>
          <p className="text-2xl text-muted-foreground font-semibold">
            🎭 The Ultimate Improv Show 🎭
          </p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8 space-y-4"
        >
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-950 dark:to-pink-950 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-purple-900 dark:text-purple-100">
              How It Works:
            </h2>
            <ul className="space-y-2 text-purple-800 dark:text-purple-200">
              <li className="flex items-start gap-2">
                <span className="text-2xl">🎬</span>
                <span>You'll face 3 improv scenarios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-2xl">🎤</span>
                <span>Speak your improvisation out loud</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-2xl">🎪</span>
                <span>The AI host will react and give feedback</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-2xl">⭐</span>
                <span>Say "End scene" when you're done with each scenario</span>
              </li>
            </ul>
          </div>

          <div className="bg-yellow-100 dark:bg-yellow-950 rounded-xl p-4 border-2 border-yellow-400 dark:border-yellow-600">
            <p className="text-sm text-yellow-900 dark:text-yellow-100 font-medium">
              ⚠️ <strong>Warning:</strong> The host gives HONEST feedback. Not always nice, but always entertaining!
            </p>
          </div>
        </motion.div>

        {/* Input */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <div>
            <label htmlFor="playerName" className="block text-sm font-semibold mb-2 text-muted-foreground">
              Your Name (Contestant Name)
            </label>
            <input
              id="playerName"
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your name..."
              className="w-full px-6 py-4 text-lg rounded-xl border-2 border-purple-300 dark:border-purple-700 focus:border-purple-500 dark:focus:border-purple-500 focus:outline-none bg-white dark:bg-slate-800 transition-colors"
              autoFocus
            />
          </div>

          <Button
            onClick={handleStart}
            size="lg"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-xl py-8 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
          >
            🎭 START IMPROV BATTLE 🎭
          </Button>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-sm text-muted-foreground mt-6"
        >
          Get ready to think on your feet! 🎪
        </motion.p>
      </motion.div>
    </div>
  );
}
