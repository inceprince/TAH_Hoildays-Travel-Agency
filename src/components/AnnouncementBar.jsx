import React, { useState } from 'react';
import './AnnouncementBar.css';

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="announcement-bar">
      <div className="announcement-content">
        <span className="announcement-text">
          🚀 New travel packages launching soon! Stay tuned for exciting updates.
        </span>
        <button 
          className="announcement-close" 
          onClick={handleClose}
          aria-label="Close announcement"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBar;
