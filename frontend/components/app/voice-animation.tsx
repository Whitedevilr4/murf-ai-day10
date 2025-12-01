'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface VoiceAnimationProps {
  isAgentSpeaking: boolean;
  isUserSpeaking: boolean;
}

export function VoiceAnimation({ isAgentSpeaking, isUserSpeaking }: VoiceAnimationProps) {
  return (
    <div className="flex items-center justify-center gap-12 py-12">
      {/* User/Customer */}
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{
            scale: isUserSpeaking ? [1, 1.1, 1] : 1,
            boxShadow: isUserSpeaking
              ? [
                  '0 0 0 0 rgba(59, 130, 246, 0.7)',
                  '0 0 0 20px rgba(59, 130, 246, 0)',
                  '0 0 0 0 rgba(59, 130, 246, 0)',
                ]
              : '0 0 0 0 rgba(59, 130, 246, 0)',
          }}
          transition={{
            duration: 1.5,
            repeat: isUserSpeaking ? Infinity : 0,
            ease: 'easeInOut',
          }}
          className={cn(
            'w-24 h-24 rounded-full flex items-center justify-center text-4xl',
            'bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800',
            isUserSpeaking && 'ring-4 ring-blue-500 ring-opacity-50'
          )}
        >
          👤
        </motion.div>
        <div className="text-center">
          <p className="font-semibold text-sm">You</p>
          {isUserSpeaking && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-blue-600 dark:text-blue-400 font-medium"
            >
              Speaking...
            </motion.p>
          )}
        </div>
      </div>

      {/* Connection Line with Animation */}
      <div className="relative w-32 h-1">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-300 via-purple-300 to-blue-300 dark:from-blue-700 dark:via-purple-700 dark:to-blue-700 rounded-full" />
        {(isAgentSpeaking || isUserSpeaking) && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-full"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )}
      </div>

      {/* Assistant */}
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{
            scale: isAgentSpeaking ? [1, 1.1, 1] : 1,
            boxShadow: isAgentSpeaking
              ? [
                  '0 0 0 0 rgba(147, 51, 234, 0.7)',
                  '0 0 0 20px rgba(147, 51, 234, 0)',
                  '0 0 0 0 rgba(147, 51, 234, 0)',
                ]
              : '0 0 0 0 rgba(147, 51, 234, 0)',
          }}
          transition={{
            duration: 1.5,
            repeat: isAgentSpeaking ? Infinity : 0,
            ease: 'easeInOut',
          }}
          className={cn(
            'w-24 h-24 rounded-full flex items-center justify-center text-4xl',
            'bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800',
            isAgentSpeaking && 'ring-4 ring-purple-500 ring-opacity-50'
          )}
        >
          🛍️
        </motion.div>
        <div className="text-center">
          <p className="font-semibold text-sm">Shopping Assistant</p>
          {isAgentSpeaking && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-purple-600 dark:text-purple-400 font-medium"
            >
              Speaking...
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}
