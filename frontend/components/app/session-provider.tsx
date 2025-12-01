'use client';

import { createContext, useContext, useMemo } from 'react';
import { RoomContext } from '@livekit/components-react';
import { APP_CONFIG_DEFAULTS, type AppConfig } from '@/app-config';
import { useRoom } from '@/hooks/useRoom';
import React from 'react';
import React from 'react';

const SessionContext = createContext<{
  appConfig: AppConfig;
  isSessionActive: boolean;
  startSession: (playerName?: string) => void;
  endSession: () => void;
  playerName?: string;
}>({
  appConfig: APP_CONFIG_DEFAULTS,
  isSessionActive: false,
  startSession: () => {},
  endSession: () => {},
  playerName: undefined,
});

interface SessionProviderProps {
  appConfig: AppConfig;
  children: React.ReactNode;
}

export const SessionProvider = ({ appConfig, children }: SessionProviderProps) => {
  const [playerName, setPlayerName] = React.useState<string>();
  const { room, isSessionActive, startSession: roomStartSession, endSession } = useRoom(appConfig, playerName);
  
  const startSession = React.useCallback((name?: string) => {
    if (name) {
      setPlayerName(name);
    }
    roomStartSession();
  }, [roomStartSession]);
  
  const contextValue = useMemo(
    () => ({ appConfig, isSessionActive, startSession, endSession, playerName }),
    [appConfig, isSessionActive, startSession, endSession, playerName]
  );

  return (
    <RoomContext.Provider value={room}>
      <SessionContext.Provider value={contextValue}>{children}</SessionContext.Provider>
    </RoomContext.Provider>
  );
};

export function useSession() {
  return useContext(SessionContext);
}
