import React from 'react';
import { useChat } from '../context/ChatContext';
import './VisualCustomizer.css';

const PRESETS = [
  { name: 'Default', value: '#e5ddd5', type: 'color' },
  { name: 'Sky High', value: 'linear-gradient(180deg, #a1c4fd 0%, #c2e9fb 100%)', type: 'gradient' },
  { name: 'Ocean Mist', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', type: 'gradient' },
  { name: 'Peach Glow', value: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', type: 'gradient' },
  { name: 'Midnight', value: '#0b141a', type: 'color' },
  { name: 'Cyberpunk', value: 'linear-gradient(45deg, #f178ff 0%, #0093e9 100%)', type: 'gradient' }
];

export const VisualCustomizer = () => {
  const { 
    backgroundConfig, setBackgroundConfig, 
    useGradientBubbles, setUseGradientBubbles 
  } = useChat();

  const handleBackgroundUpload = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const type = file.type.startsWith('video') ? 'video' : 'image';
    setBackgroundConfig({ type, value: url });
  };

  return (
    <div className="visual-customizer">
      <div className="custom-section">
        <label>Messenger Presets</label>
        <div className="preset-grid">
          {PRESETS.map(p => (
            <div 
              key={p.name} 
              className={`preset-item ${backgroundConfig.value === p.value ? 'active' : ''}`}
              style={{ background: p.value }}
              title={p.name}
              onClick={() => setBackgroundConfig(p)}
            />
          ))}
        </div>
      </div>

      <div className="custom-section">
        <label>Custom Background</label>
        <div className="bg-controls">
          <input 
            type="color" 
            value={backgroundConfig.type === 'color' ? backgroundConfig.value : '#ffffff'}
            onChange={(e) => setBackgroundConfig({ type: 'color', value: e.target.value })} 
          />
          <button className="btn-upload" onClick={() => document.getElementById('bg-upload').click()}>
             Upload BG
          </button>
          <input 
            id="bg-upload"
            type="file" 
            accept="image/*,video/*" 
            style={{ display: 'none' }}
            onChange={(e) => handleBackgroundUpload(e.target.files[0])}
          />
        </div>
      </div>

      <div className="custom-section">
        <label className="checkbox-row">
          <input 
            type="checkbox" 
            checked={useGradientBubbles} 
            onChange={(e) => setUseGradientBubbles(e.target.checked)}
          />
          Gradient Chat Bubbles
        </label>
      </div>
    </div>
  );
};
