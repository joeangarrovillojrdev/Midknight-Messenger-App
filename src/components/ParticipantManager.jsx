import React from 'react';
import { useChat } from '../context/ChatContext';
import './ParticipantManager.css';

export const ParticipantManager = () => {
  const { participants, updateParticipant, addParticipant, removeParticipant } = useChat();

  const handleAddParticipant = () => {
    addParticipant(`User ${participants.length + 1}`);
  };

  const handleAvatarUpload = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      updateParticipant(id, { avatarUrl: e.target.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="participant-manager">
      <div className="participant-list">
        {participants.map((p) => (
          <div key={p.id} className="participant-item">
            <div className="avatar-container">
              <div 
                className="p-avatar" 
                style={{ 
                  backgroundColor: p.avatarUrl ? 'transparent' : p.color,
                  backgroundImage: p.avatarUrl ? `url(${p.avatarUrl})` : 'none',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
                onClick={() => document.getElementById(`avatar-input-${p.id}`).click()}
              >
                {!p.avatarUrl && p.name[0]}
              </div>
              <input 
                id={`avatar-input-${p.id}`}
                type="file" 
                accept="image/*" 
                style={{ display: 'none' }}
                onChange={(e) => handleAvatarUpload(p.id, e.target.files[0])}
              />
            </div>
            <input 
              type="text" 
              value={p.name} 
              onChange={(e) => updateParticipant(p.id, { name: e.target.value })}
            />
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                checked={p.isUser} 
                onChange={(e) => updateParticipant(p.id, { isUser: e.target.checked })}
              />
              Sent
            </label>
            <div className="color-swatches">
              <div className="swatch-wrapper" style={{ backgroundColor: p.color }} title="Avatar Color">
                <input 
                  type="color" 
                  value={p.color}
                  onChange={(e) => updateParticipant(p.id, { color: e.target.value })}
                />
              </div>
              <div className="swatch-wrapper" style={{ backgroundColor: p.bubbleColor || '#ffffff' }} title="Bubble Color 1">
                <input 
                  type="color" 
                  value={p.bubbleColor || '#ffffff'}
                  onChange={(e) => updateParticipant(p.id, { bubbleColor: e.target.value })}
                />
              </div>
              <div className="swatch-wrapper" style={{ backgroundColor: p.bubbleColor2 || '#f0f2f5' }} title="Bubble Color 2">
                <input 
                  type="color" 
                  value={p.bubbleColor2 || '#f0f2f5'}
                  onChange={(e) => updateParticipant(p.id, { bubbleColor2: e.target.value })}
                />
              </div>
            </div>
            <select 
              className="gradient-select"
              value={p.gradientDirection} 
              onChange={(e) => updateParticipant(p.id, { gradientDirection: e.target.value })}
            >
              <option value="to right">L → R</option>
              <option value="to bottom">T ↓ B</option>
              <option value="radial">Center</option>
            </select>
            <button className="btn-delete" onClick={() => removeParticipant(p.id)}>×</button>
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={handleAddParticipant}>+ Add Participant</button>
    </div>
  );
};
