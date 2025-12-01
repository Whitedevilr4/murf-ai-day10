'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useVoiceAssistant, useLocalParticipant, useTrackToggle } from '@livekit/components-react';
import { Track } from 'livekit-client';
import { MicrophoneIcon, MicrophoneSlashIcon } from '@phosphor-icons/react/dist/ssr';
import { Button } from '@/components/livekit/button';
import { useChatMessages } from '@/hooks/useChatMessages';
import { useConnectionTimeout } from '@/hooks/useConnectionTimout';
import { useDebugMode } from '@/hooks/useDebug';
import { useSession } from '@/components/app/session-provider';
import { ScrollArea } from '../livekit/scroll-area/scroll-area';
import { cn } from '@/lib/utils';

const IN_DEVELOPMENT = process.env.NODE_ENV !== 'production';

interface ImprovSessionProps {
  playerName: string;
}

export const ImprovSession = ({ playerName }: ImprovSessionProps) => {
  useConnectionTimeout(200_000);
  useDebugMode({ enabled: IN_DEVELOPMENT });

  const messages = useChatMessages();
  const { endSession } = useSession();
  
  const { state: agentState } = useVoiceAssistant();
  const { localParticipant } = useLocalParticipant();
  
  const { enabled: isMicEnabled, toggle: toggleMic } = useTrackToggle({
    source: Track.Source.Microphone,
  });
  
  const [isPlayerSpeaking, setIsPlayerSpeaking] = useState(false);
  const [currentRound, setCurrentRound] = useState(0);
  const [gamePhase, setGamePhase] = useState<'intro' | 'scenario' | 'feedback' | 'done'>('intro');
  
  const isAgentSpeaking = agentState === 'speaking';

  // Monitor local microphone for speaking
  useEffect(() => {
    if (!localParticipant) return;

    const handleSpeakingChanged = (speaking: boolean) => {
      setIsPlayerSpeaking(speaking);
    };

    localParticipant.on('isSpeakingChanged', handleSpeakingChanged);

    return () => {
      localParticipant.off('isSpeakingChanged', handleSpeakingChanged);
    };
  }, [localParticipant]);

  // Parse messages for game state
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && !lastMessage.from?.isLocal) {
      const text = lastMessage.message;
      
      // Detect round number
      const roundMatch = text.match(/ROUND (\d+)/i);
      if (roundMatch) {
        setCurrentRound(parseInt(roundMatch[1]));
        setGamePhase('scenario');
      }
      
      // Detect game end
      if (text.toLowerCase().includes('game ended') || text.toLowerCase().includes('closing summary')) {
        setGamePhase('done');
      }
    }
  }, [messages]);

  const handleEndGame = () => {
    endSession();
  };

  return (
    <section className="bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 relative z-10 h-full w-full overflow-hidden flex flex-col">
      {/* Header */}
      <div className="border-b border-purple-300/30 px-6 py-4 flex items-center justify-between bg-black/30 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎭</span>
          <div>
            <h1 className="text-2xl font-black text-white">IMPROV BATTLE</h1>
            <p className="text-sm text-purple-200">Contestant: {playerName}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Round Counter */}
          {currentRound > 0 && (
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-white/50">
              <span className="text-white font-bold">Round {currentRound}/3</span>
            </div>
          )}
          
          {/* Mic Status */}
          {!isMicEnabled && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500 border border-red-300">
              <MicrophoneSlashIcon weight="bold" className="w-4 h-4 text-white" />
              <span className="text-xs font-medium text-white">Muted</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="max-w-5xl mx-auto px-6 py-8">
            {/* Speaking Indicators */}
            <div className="flex justify-center gap-8 mb-8">
              {/* Host */}
              <motion.div
                animate={{
                  scale: isAgentSpeaking ? [1, 1.1, 1] : 1,
                  boxShadow: isAgentSpeaking 
                    ? '0 0 30px rgba(168, 85, 247, 0.8)' 
                    : '0 0 0px rgba(168, 85, 247, 0)',
                }}
                transition={{ duration: 0.5, repeat: isAgentSpeaking ? Infinity : 0 }}
                className="flex flex-col items-center gap-3"
              >
                <div className={cn(
                  "w-32 h-32 rounded-full flex items-center justify-center text-6xl border-4 transition-all",
                  isAgentSpeaking 
                    ? "bg-gradient-to-br from-purple-500 to-pink-500 border-white" 
                    : "bg-purple-800 border-purple-600"
                )}>
                  🎪
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">HOST</p>
                  {isAgentSpeaking && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-purple-300 text-sm"
                    >
                      Speaking...
                    </motion.p>
                  )}
                </div>
              </motion.div>

              {/* Player */}
              <motion.div
                animate={{
                  scale: isPlayerSpeaking ? [1, 1.1, 1] : 1,
                  boxShadow: isPlayerSpeaking 
                    ? '0 0 30px rgba(236, 72, 153, 0.8)' 
                    : '0 0 0px rgba(236, 72, 153, 0)',
                }}
                transition={{ duration: 0.5, repeat: isPlayerSpeaking ? Infinity : 0 }}
                className="flex flex-col items-center gap-3"
              >
                <div className={cn(
                  "w-32 h-32 rounded-full flex items-center justify-center text-6xl border-4 transition-all",
                  isPlayerSpeaking 
                    ? "bg-gradient-to-br from-pink-500 to-red-500 border-white" 
                    : "bg-pink-800 border-pink-600"
                )}>
                  🎤
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">{playerName}</p>
                  {isPlayerSpeaking && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-pink-300 text-sm"
                    >
                      Performing...
                    </motion.p>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Game Phase Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              {gamePhase === 'intro' && (
                <div className="bg-purple-800/50 backdrop-blur-sm rounded-xl p-6 border-2 border-purple-400">
                  <p className="text-white text-xl font-semibold">
                    🎬 Get ready for the show to begin!
                  </p>
                </div>
              )}
              {gamePhase === 'scenario' && (
                <div className="bg-pink-800/50 backdrop-blur-sm rounded-xl p-6 border-2 border-pink-400">
                  <p className="text-white text-xl font-semibold">
                    🎭 Scenario in progress - Give it your all!
                  </p>
                  <p className="text-pink-200 text-sm mt-2">
                    Say "End scene" when you're finished
                  </p>
                </div>
              )}
              {gamePhase === 'feedback' && (
                <div className="bg-yellow-800/50 backdrop-blur-sm rounded-xl p-6 border-2 border-yellow-400">
                  <p className="text-white text-xl font-semibold">
                    💬 Host is giving feedback...
                  </p>
                </div>
              )}
              {gamePhase === 'done' && (
                <div className="bg-green-800/50 backdrop-blur-sm rounded-xl p-6 border-2 border-green-400">
                  <p className="text-white text-xl font-semibold">
                    🎉 Show Complete! Great job!
                  </p>
                </div>
              )}
            </motion.div>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <h3 className="text-white font-bold text-lg mb-3">💡 Quick Tips:</h3>
              <ul className="space-y-2 text-purple-200">
                <li>• Commit to your character fully</li>
                <li>• Don't be afraid to be absurd</li>
                <li>• Say "End scene" when you're done</li>
                <li>• The host will give honest feedback</li>
                <li>• Say "stop game" anytime to exit</li>
              </ul>
            </motion.div>
          </div>
        </ScrollArea>
      </div>

      {/* Footer Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="border-t border-purple-300/30 px-4 py-4 bg-black/30 backdrop-blur-sm"
      >
        <div className="flex flex-col gap-3 max-w-4xl mx-auto">
          {/* Status Text */}
          <div className="flex items-center gap-2 justify-center">
            <span className="text-2xl">🎤</span>
            <p className="text-sm text-purple-200 text-center">
              {isMicEnabled ? 'Microphone active - Speak your improv!' : 'Microphone is muted'}
            </p>
          </div>

          {/* Control Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md mx-auto">
            {/* Mute/Unmute Button */}
            <Button
              variant="outline"
              size="lg"
              onClick={() => toggleMic()}
              className={cn(
                'flex items-center justify-center gap-2 w-full border-2',
                !isMicEnabled 
                  ? 'bg-red-500 border-red-300 hover:bg-red-600' 
                  : 'bg-purple-600 border-purple-400 hover:bg-purple-700'
              )}
            >
              {isMicEnabled ? (
                <>
                  <MicrophoneIcon weight="bold" className="w-5 h-5 text-white" />
                  <span className="text-white">Mute</span>
                </>
              ) : (
                <>
                  <MicrophoneSlashIcon weight="bold" className="w-5 h-5 text-white" />
                  <span className="text-white">Unmute</span>
                </>
              )}
            </Button>

            {/* End Show Button */}
            <Button
              variant="destructive"
              size="lg"
              onClick={handleEndGame}
              className="flex items-center justify-center gap-2 w-full"
            >
              <span>🚪</span>
              <span>Exit Show</span>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
