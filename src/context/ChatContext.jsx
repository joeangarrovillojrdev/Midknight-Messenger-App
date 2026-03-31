import React, { createContext, useContext, useState, useCallback } from 'react';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within a ChatProvider');
  return context;
};

export const ChatProvider = ({ children }) => {
  const [participants, setParticipants] = useState([
    { id: 'p1', name: 'Alex', avatar: '', avatarUrl: '', color: '#0084ff', bubbleColor: '#0084ff', bubbleColor2: null, gradientDirection: 'to right', isUser: true },
    { id: 'p2', name: 'Sam', avatar: '', avatarUrl: '', color: '#65676b', bubbleColor: '#ffffff', bubbleColor2: null, gradientDirection: 'to bottom', isUser: false },
  ]);

  const [messages, setMessages] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [simulationStartTime, setSimulationStartTime] = useState(new Date().toISOString());
  const [mode, setMode] = useState('manual');
  const [srtData, setSrtData] = useState([]);
  
  // New Visual States
  const [backgroundConfig, setBackgroundConfig] = useState({ type: 'color', value: '#e5ddd5' });
  const [useGradientBubbles, setUseGradientBubbles] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [alwaysShowKeyboard, setAlwaysShowKeyboard] = useState(false);

  // Synchronized Typing State
  const [typingStatus, setTypingStatus] = useState(null); // { senderId, currentText, targetKey }
  
  const addMessage = useCallback((message) => {
    setMessages((prev) => [...prev, {
      ...message,
      id: Date.now() + Math.random().toString(36).substr(2, 9),
      status: 'delivered'
    }]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setIsSimulating(false);
  }, []);


  const updateParticipant = useCallback((id, updates) => {
    setParticipants((prev) => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const addParticipant = useCallback((name = 'New User') => {
    const newId = `p${Date.now()}`;
    setParticipants(prev => [...prev, {
      id: newId,
      name,
      avatar: '',
      avatarUrl: '',
      color: '#' + Math.floor(Math.random()*16777215).toString(16),
      bubbleColor: '#ffffff',
      bubbleColor2: null,
      gradientDirection: 'to right',
      isUser: false
    }]);
  }, []);

  const removeParticipant = useCallback((id) => {
    setParticipants(prev => prev.filter(p => p.id !== id));
  }, []);

  return (
    <ChatContext.Provider value={{
      participants,
      setParticipants,
      messages,
      addMessage,
      clearMessages,
      isSimulating,
      setIsSimulating,
      speed,
      setSpeed,
      simulationStartTime,
      setSimulationStartTime,
      mode,
      setMode,
      srtData,
      setSrtData,
      updateParticipant,
      addParticipant,
      removeParticipant,
      backgroundConfig,
      setBackgroundConfig,
      useGradientBubbles,
      setUseGradientBubbles,
      typingStatus,
      setTypingStatus,
      audioFile,
      setAudioFile,
      alwaysShowKeyboard,
      setAlwaysShowKeyboard
    }}>
      {children}
    </ChatContext.Provider>
  );
};
