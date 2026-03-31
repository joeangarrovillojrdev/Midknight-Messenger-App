import React, { useState } from 'react';
import { useChat } from '../context/ChatContext';
import { parseSRT } from '../utils/srtParser';
import './ControlPanel.css';

export const ControlPanel = () => {
  const { 
    isSimulating, setIsSimulating, 
    speed, setSpeed, 
    mode, setMode, 
    setSrtData, 
    clearMessages, 
    participants, 
    addMessage,
    simulationStartTime,
    setSimulationStartTime,
    audioFile,
    setAudioFile,
    alwaysShowKeyboard,
    setAlwaysShowKeyboard
  } = useChat();

  const toLocalISOString = (dateStr) => {
    const date = new Date(dateStr);
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
  };

  const [srtInput, setSrtInput] = useState('');
  const [manualText, setManualText] = useState('');
  const [selectedSender, setSelectedSender] = useState(participants[0]?.id || '');

  const handleStartSimulation = () => {
    if (mode === 'srt') {
      const parsed = parseSRT(srtInput);
      // Cycle through all participants
      const enriched = parsed.map((entry, i) => ({
        ...entry,
        senderId: participants[i % participants.length]?.id
      }));
      setSrtData(enriched);
    }
    clearMessages();
    setIsSimulating(true);
  };

  const handleStopSimulation = () => {
    setIsSimulating(false);
  };

  const handleSendManual = () => {
    if (!manualText.trim()) return;
    
    // In manual mode, we activate simulation state to start video backgrounds
    if (!isSimulating) setIsSimulating(true);
    
    // In manual mode, we just add it immediately or with a "typing" delay simulation
    // For simplicity here, we add it to the message list
    addMessage({
      senderId: selectedSender,
      text: manualText,
      timestamp: new Date().toISOString()
    });
    setManualText('');
  };

  return (
    <div className="control-panel">
      <div className="control-group">
        <label>Simulation Mode</label>
        <div className="mode-toggle">
          <button 
            className={mode === 'manual' ? 'active' : ''} 
            onClick={() => setMode('manual')}
          >Manual</button>
          <button 
            className={mode === 'srt' ? 'active' : ''} 
            onClick={() => setMode('srt')}
          >SRT / Song</button>
        </div>
      </div>

      {mode === 'srt' && (
        <div className="control-group">
          <label>Paste SRT Content</label>
          <textarea 
            rows="5" 
            placeholder="1\n00:00:01,000 --> 00:00:04,000\nHello..."
            value={srtInput}
            onChange={(e) => setSrtInput(e.target.value)}
          />
          <div className="audio-upload">
            <label className="file-input-label">
              <span>{audioFile ? '🎵 ' + audioFile.name : 'Choose MP3 sync file'}</span>
              <input 
                type="file" 
                accept="audio/*" 
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const url = URL.createObjectURL(file);
                    setAudioFile({ url, name: file.name });
                  }
                }} 
              />
            </label>
            {audioFile && (
              <button className="btn-clear-audio" onClick={() => setAudioFile(null)}>✕</button>
            )}
          </div>
        </div>
      )}

      {mode === 'manual' && (
        <div className="control-group">
          <label>Send Message</label>
          <select value={selectedSender} onChange={(e) => setSelectedSender(e.target.value)}>
            {participants.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <div className="manual-input">
            <input 
              type="text" 
              placeholder="Type a message..." 
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendManual()}
            />
            <button onClick={handleSendManual}>Send</button>
          </div>
        </div>
      )}

      <div className="control-group">
        <label>Settings</label>
        <div className="settings-row">
          <span>Speed:</span>
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value="1">1x</option>
            <option value="2">2x</option>
            <option value="5">5x</option>
            <option value="10">10x</option>
          </select>
        </div>
        <div className="settings-row">
          <span>Start:</span>
          <input 
            type="datetime-local" 
            value={toLocalISOString(simulationStartTime)} 
            onChange={(e) => setSimulationStartTime(new Date(e.target.value).toISOString())}
          />
        </div>
        <div className="settings-row">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={alwaysShowKeyboard} 
              onChange={(e) => setAlwaysShowKeyboard(e.target.checked)} 
            />
            Keep Keyboard Visible
          </label>
        </div>
      </div>

      <div className="actions">
        {!isSimulating ? (
          <button className="btn-primary start" onClick={handleStartSimulation}>Start Simulation</button>
        ) : (
          <button className="btn-primary stop" onClick={handleStopSimulation}>Stop Simulation</button>
        )}
        <button className="btn-secondary" onClick={clearMessages}>Clear Chat</button>
      </div>
    </div>
  );
};
