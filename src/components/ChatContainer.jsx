import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { useChatEngine } from '../hooks/useChatEngine';
import { Keyboard } from './Keyboard';
import './ChatContainer.css';

export const ChatContainer = () => {
  const { messages, participants, backgroundConfig, useGradientBubbles, typingStatus, alwaysShowKeyboard, isSimulating } = useChat();
  const { elapsedTime } = useChatEngine();
  const scrollRef = useRef(null);
  const videoRef = useRef(null);

  // Auto-pause/play video background
  useEffect(() => {
    if (videoRef.current) {
      if (isSimulating) {
        videoRef.current.play().catch(e => console.log('Video playback paused or failed', e));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isSimulating]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typingStatus]);

  const getParticipant = (id) => participants.find(p => p.id === id) || {};

  const backgroundStyle = {
    backgroundColor: backgroundConfig.type === 'color' ? backgroundConfig.value : 'transparent',
    backgroundImage: backgroundConfig.type !== 'color' ? (backgroundConfig.type === 'image' ? `url(${backgroundConfig.value})` : backgroundConfig.value) : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  };

  const typingParticipant = typingStatus ? getParticipant(typingStatus.senderId) : null;
  const isUserTyping = typingStatus && typingParticipant?.isUser;

  const inputStyle = {};
  if (typingParticipant && typingParticipant.bubbleColor2) {
    const { bubbleColor: c1, bubbleColor2: c2, gradientDirection: dir } = typingParticipant;
    inputStyle.background = dir === 'radial' 
      ? `radial-gradient(circle, ${c1}, ${c2})` 
      : `linear-gradient(${dir}, ${c1}, ${c2})`;
    inputStyle.color = 'white';
  }

  return (
    <div className={`chat-container ${(isUserTyping || alwaysShowKeyboard) ? 'with-keyboard' : ''}`} style={backgroundStyle}>
      {backgroundConfig.type === 'video' && (
        <video 
          ref={videoRef}
          src={backgroundConfig.value} 
          className="background-video" 
          muted 
          loop 
          playsInline 
        />
      )}
      <div className="messages-list" ref={scrollRef}>
        {messages.length === 0 && (
          <ConversationStart participants={participants} backgroundConfig={backgroundConfig} />
        )}
        {messages.map((msg, index) => (
          <MessageBubble 
            key={msg.id || index}
            message={msg}
            participant={getParticipant(msg.senderId)}
            useGradient={useGradientBubbles}
          />
        ))}
        
        {typingStatus && !getParticipant(typingStatus.senderId).isUser && (
          <TypingIndicator participant={getParticipant(typingStatus.senderId)} />
        )}
      </div>
      
      {isUserTyping && (
        <div className="input-animation-bar">
          <div className="input-field" style={inputStyle}>
            {typingStatus.currentText}
            <span className="cursor" style={{ backgroundColor: inputStyle.color || 'var(--accent-color)' }}>|</span>
          </div>
          <button className="send-button" style={{ color: inputStyle.background ? typingParticipant.bubbleColor : 'var(--accent-color)' }}>
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      )}
      <Keyboard isTyping={isUserTyping || alwaysShowKeyboard} targetKey={isUserTyping ? typingStatus?.targetKey : null} />
    </div>
  );
};

const getContrastColor = (hexcolor) => {
  if (!hexcolor || hexcolor.startsWith('linear-gradient')) return 'white';
  const r = parseInt(hexcolor.substr(1, 2), 16);
  const g = parseInt(hexcolor.substr(3, 2), 16);
  const b = parseInt(hexcolor.substr(5, 2), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 128) ? 'black' : 'white';
};

const MessageBubble = ({ message, participant, useGradient }) => {
  const isSent = participant.isUser;
  const { bubbleColor: c1, bubbleColor2: c2, gradientDirection: dir } = participant;
  
  const bubbleStyle = {};
  if (c2) {
    bubbleStyle.background = dir === 'radial' 
      ? `radial-gradient(circle, ${c1}, ${c2})` 
      : `linear-gradient(${dir}, ${c1}, ${c2})`;
    bubbleStyle.color = 'white';
  } else {
    bubbleStyle.backgroundColor = c1;
    bubbleStyle.color = getContrastColor(c1);
  }

  return (
    <div className={`message-wrapper ${isSent ? 'sent' : 'received'}`}>
      {!isSent && (
        <Avatar participant={participant} />
      )}
      <div className="bubble-content">
        {!isSent && <div className="participant-name">{participant.name}</div>}
        <div 
          className={`bubble ${isSent && useGradient ? 'gradient' : ''}`}
          style={bubbleStyle}
        >
          {message.text}
          <div className="message-time" style={{ color: 'inherit', opacity: 0.7 }}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
      {isSent && (
        <Avatar participant={participant} />
      )}
    </div>
  );
};

const Avatar = ({ participant, size = 28 }) => (
  <div 
    className="participant-avatar" 
    style={{ 
      width: size,
      height: size,
      fontSize: size * 0.4 + 'px',
      backgroundColor: participant.avatarUrl ? 'transparent' : participant.color,
      backgroundImage: participant.avatarUrl ? `url(${participant.avatarUrl})` : 'none',
      color: getContrastColor(participant.color)
    }}
  >
    {!participant.avatarUrl && participant.name[0]}
  </div>
);

const GroupAvatar = ({ participants, size = 40 }) => {
  if (participants.length === 1) {
    return <Avatar participant={participants[0]} size={size} />;
  }

  // Show up to 3 participants in a splice
  const displayParticipants = participants.slice(0, 3);
  
  return (
    <div className="group-avatar" style={{ width: size, height: size }}>
      {displayParticipants.map((p, i) => (
        <div 
          key={p.id} 
          className={`group-avatar-member member-${i + 1}`}
          style={{ 
            backgroundColor: p.avatarUrl ? 'transparent' : p.color,
            backgroundImage: p.avatarUrl ? `url(${p.avatarUrl})` : 'none',
            color: getContrastColor(p.color)
          }}
        >
          {!p.avatarUrl && p.name[0]}
        </div>
      ))}
    </div>
  );
};

const ConversationStart = ({ participants, backgroundConfig }) => {
  const others = participants.filter(p => !p.isUser);
  if (others.length === 0) return null;

  const names = others.map(p => p.name).join(', ');
  
  // Determine text color based on background contrast
  const textColor = backgroundConfig.type === 'color' 
    ? getContrastColor(backgroundConfig.value) 
    : (backgroundConfig.type === 'gradient' ? 'white' : 'var(--text-primary)');

  return (
    <div className="conversation-start" style={{ color: textColor }}>
      <GroupAvatar participants={others} size={100} />
      <h2 className="conversation-start-name" style={{ color: textColor }}>{names}</h2>
      <p className="conversation-start-info" style={{ color: textColor, opacity: 0.7 }}>
        <svg viewBox="0 0 24 24" width="14" height="14" style={{ verticalAlign: 'middle', marginRight: '4px' }}>
          <path fill="currentColor" d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
        </svg>
        Messages and calls are secured with end-to-end encryption. Only people in this chat can read, listen to, or share them. <a href="#" style={{ color: 'inherit', textDecoration: 'underline' }}>Learn more</a>
      </p>
    </div>
  );
};

const TypingIndicator = ({ participant }) => {
  const isSent = participant.isUser;
  const { bubbleColor: c1, bubbleColor2: c2, gradientDirection: dir } = participant;
  
  const bubbleStyle = {};
  let dotColor = 'white';

  if (c2) {
    bubbleStyle.background = dir === 'radial' 
      ? `radial-gradient(circle, ${c1}, ${c2})` 
      : `linear-gradient(${dir}, ${c1}, ${c2})`;
  } else {
    bubbleStyle.backgroundColor = c1;
    dotColor = getContrastColor(c1);
  }
  
  return (
    <div className={`message-wrapper ${isSent ? 'sent' : 'received'}`}>
      {!isSent && <Avatar participant={participant} />}
      <div 
        className="bubble typing"
        style={bubbleStyle}
      >
        <span style={{ backgroundColor: dotColor }}></span>
        <span style={{ backgroundColor: dotColor }}></span>
        <span style={{ backgroundColor: dotColor }}></span>
      </div>
      {isSent && <Avatar participant={participant} />}
    </div>
  );
};
