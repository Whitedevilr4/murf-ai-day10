'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoomContext } from '@livekit/components-react';
import { useSession } from '@/components/app/session-provider';
import { ImprovWelcome } from '@/components/app/improv-welcome';
import { ImprovSession } from '@/components/app/improv-session';

export function ViewController() {
  const room = useRoomContext();
  const isSessionActiveRef = useRef(false);
  const { isSessionActive, startSession } = useSession();
  
  const [improvPlayerName, setImprovPlayerName] = useState('');

  // animation handler holds a reference to stale isSessionActive value
  isSessionActiveRef.current = isSessionActive;

  // disconnect room after animation completes
  const handleAnimationComplete = () => {
    if (!isSessionActiveRef.current && room.state !== 'disconnected') {
      room.disconnect();
    }
  };

  const handleImprovStart = (playerName: string) => {
    setImprovPlayerName(playerName);
    startSession(playerName); // Pass the player name to the session
  };

  return (
    <AnimatePresence mode="wait">
      {/* Improv Welcome */}
      {!isSessionActive && (
        <motion.div
          key="improv-welcome"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ImprovWelcome onStart={handleImprovStart} />
        </motion.div>
      )}
      
      {/* Improv Session */}
      {isSessionActive && (
        <motion.div
          key="improv-session"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onAnimationComplete={handleAnimationComplete}
        >
          <ImprovSession playerName={improvPlayerName} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
