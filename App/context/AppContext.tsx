
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { EnergyData, UserProgress, ChatMessage } from '../types';
import { mockEnergyData, mockUserProgress } from '../data/mockData';

interface AppContextType {
  energyData: EnergyData[];
  userProgress: UserProgress;
  chatMessages: ChatMessage[];
  currentSubscription: string;
  updateEnergyData: (data: EnergyData[]) => void;
  updateUserProgress: (progress: UserProgress) => void;
  addChatMessage: (message: ChatMessage) => void;
  updateSubscription: (planId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [energyData, setEnergyData] = useState<EnergyData[]>(mockEnergyData);
  const [userProgress, setUserProgress] = useState<UserProgress>(mockUserProgress);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentSubscription, setCurrentSubscription] = useState('plus');

  const updateEnergyData = (data: EnergyData[]) => {
    console.log('Updating energy data:', data.length, 'entries');
    setEnergyData(data);
  };

  const updateUserProgress = (progress: UserProgress) => {
    console.log('Updating user progress:', progress);
    setUserProgress(progress);
  };

  const addChatMessage = (message: ChatMessage) => {
    console.log('Adding chat message:', message.text.substring(0, 50) + '...');
    setChatMessages(prev => [...prev, message]);
  };

  const updateSubscription = (planId: string) => {
    console.log('Updating subscription to:', planId);
    setCurrentSubscription(planId);
  };

  const value: AppContextType = {
    energyData,
    userProgress,
    chatMessages,
    currentSubscription,
    updateEnergyData,
    updateUserProgress,
    addChatMessage,
    updateSubscription,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
