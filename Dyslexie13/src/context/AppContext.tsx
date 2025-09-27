import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define the types for our app settings
type FontType = 'OpenDyslexic' | 'Arial' | 'Comic Sans MS';
type ColorTheme = 'light' | 'dark';

interface AppSettings {
  fontSize: number;
  letterSpacing: number;
  lineHeight: number;
  fontType: FontType;
  colorTheme: ColorTheme;
  speechRate: number;
  voiceEnabled: boolean;
}

interface AppContextType {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  resetSettings: () => void;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
  speakWord: (word: string) => void;
}

// Default settings
const defaultSettings: AppSettings = {
  fontSize: 18,
  letterSpacing: 1,
  lineHeight: 1.5,
  fontType: 'Arial',
  colorTheme: 'light',
  speechRate: 1,
  voiceEnabled: true,
};

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    // Load settings from localStorage if available
    const savedSettings = localStorage.getItem('dyslexie13-settings');
    return savedSettings ? JSON.parse(savedSettings) : defaultSettings;
  });

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('dyslexie13-settings', JSON.stringify(settings));
  }, [settings]);

  // Speech synthesis
  const speakText = (text: string) => {
    if (!settings.voiceEnabled) return;
    
    // Cancel any ongoing speech
    stopSpeaking();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = settings.speechRate;
    window.speechSynthesis.speak(utterance);
  };

  const speakWord = (word: string) => {
    if (!settings.voiceEnabled) return;
    
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = settings.speechRate;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
  };

  // Update settings
  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prevSettings => ({ ...prevSettings, ...newSettings }));
  };

  // Reset settings to default
  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <AppContext.Provider value={{
      settings,
      updateSettings,
      resetSettings,
      speakText,
      stopSpeaking,
      speakWord
    }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook for using the app context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};