import { useEffect, useRef, useState, useCallback } from 'react';
import { useChat } from '../context/ChatContext';

export const useChatEngine = () => {
  const { 
    isSimulating, 
    speed, 
    srtData, 
    addMessage, 
    participants,
    simulationStartTime,
    setSimulationStartTime,
    setTypingStatus,
    audioFile,
    setIsSimulating
  } = useChat();

  const [elapsedTime, setElapsedTime] = useState(0); 
  const lastTickRef = useRef(Date.now());
  const processedMessageIds = useRef(new Set());
  const audioRef = useRef(new Audio());

  // Handle Audio Src
  useEffect(() => {
    if (audioFile?.url) {
      audioRef.current.src = audioFile.url;
      audioRef.current.load();
    } else {
      audioRef.current.pause();
      audioRef.current.src = "";
    }
  }, [audioFile]);

  // Handle Audio Playback
  useEffect(() => {
    if (isSimulating && audioFile) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audioRef.current.pause();
      if (!isSimulating) {
        audioRef.current.currentTime = 0;
      }
    }
  }, [isSimulating, audioFile]);

  // Handle Audio End
  useEffect(() => {
    const audio = audioRef.current;
    const handleEnd = () => setIsSimulating(false);
    audio.addEventListener('ended', handleEnd);
    return () => audio.removeEventListener('ended', handleEnd);
  }, [setIsSimulating]);

  // Reset engine when simulation starts
  useEffect(() => {
    if (isSimulating) {
      setElapsedTime(0);
      processedMessageIds.current = new Set();
      lastTickRef.current = Date.now();
    }
  }, [isSimulating]);

  // Simulation Tick
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;

      if (audioFile && !audioRef.current.paused) {
        // Use audio time as source of truth for perfect sync
        setElapsedTime(audioRef.current.currentTime * 1000);
      } else {
        setElapsedTime((prev) => prev + delta * speed);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [isSimulating, speed]);

  // Message Checker (SRT Mode)
  useEffect(() => {
    if (!isSimulating || !srtData.length) return;

    srtData.forEach((entry) => {
      if (processedMessageIds.current.has(entry.id)) return;

      const timeToStart = entry.startTime - elapsedTime;
      const senderId = entry.senderId || participants[1]?.id;

      // Start typing phase 2 seconds (relative) before message
      const typingLeadTime = 2500; // Increased lead time for typing animation
      
      if (timeToStart <= typingLeadTime && timeToStart > 0) {
        const text = entry.text;
        const progress = 1 - (timeToStart / typingLeadTime);
        const charCount = Math.floor(text.length * progress);
        const currentText = text.substring(0, charCount);
        const targetKey = text[charCount]?.toUpperCase() || null;

        setTypingStatus({ 
          senderId, 
          currentText, 
          targetKey 
        });
      }

      // Add message when time reached
      if (timeToStart <= 0) {
        setTypingStatus(null);
        
        addMessage({
          senderId,
          text: entry.text,
          timestamp: new Date(new Date(simulationStartTime).getTime() + entry.startTime).toISOString()
        });
        
        processedMessageIds.current.add(entry.id);
      }
    });
  }, [elapsedTime, isSimulating, srtData, addMessage, participants, simulationStartTime, setTypingStatus]);

  return { elapsedTime };
};
