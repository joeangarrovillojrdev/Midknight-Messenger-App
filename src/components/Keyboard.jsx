import React, { useState, useEffect } from 'react';
import './Keyboard.css';

const KEYS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

export const Keyboard = ({ isTyping, targetKey }) => {
  if (!isTyping) return null;

  return (
    <div className="keyboard-container">
      <div className="keyboard-rows">
        {/* Row 1 */}
        <div className="keyboard-row">
          {KEYS[0].map(key => (
            <div key={key} className={`key ${targetKey === key ? 'active' : ''}`}>{key}</div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="keyboard-row">
          {KEYS[1].map(key => (
            <div key={key} className={`key ${targetKey === key ? 'active' : ''}`}>{key}</div>
          ))}
        </div>

        {/* Row 3 */}
        <div className="keyboard-row">
          <div className="key control shift">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="currentColor" d="M12 20V8.83l4.59 4.58L18 12l-6-6-6 6 1.41 1.41L11 8.83V20h2z" />
            </svg>
          </div>
          {KEYS[2].map(key => (
            <div key={key} className={`key ${targetKey === key ? 'active' : ''}`}>{key}</div>
          ))}
          <div className="key control backspace">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="currentColor" d="M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H7.07L2.4 12l4.66-7H22v14zm-11.59-2L14 13.41 17.59 17 19 15.59 15.41 12 19 8.41 17.59 7 14 10.59 10.41 7 9 8.41 12.59 12 9 15.59 10.41 17z" />
            </svg>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="keyboard-row last">
          <div className="key control">123</div>
          <div className="key icon-btn">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="currentColor" d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5s.67 1.5 1.5 1.5zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
            </svg>
          </div>
          <div className="key icon-btn">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="currentColor" d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
              <path fill="currentColor" d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
            </svg>
          </div>
          <div className="key space">space</div>
          <div className="key control return">return</div>
        </div>
      </div>
    </div>
  );
};
