import React, { useEffect, useState } from 'react';

interface MessageAlertProps {
  type: 'success' | 'error';
  message: string;
  onClose?: () => void;
  autoHide?: boolean;
  duration?: number;
}

const MessageAlert: React.FC<MessageAlertProps> = ({
  type,
  message,
  onClose,
  autoHide = true,
  duration = 5000
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) {
          setTimeout(onClose, 300); // Wait for fade animation
        }
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [autoHide, duration, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) {
      setTimeout(onClose, 300); // Wait for fade animation
    }
  };

  if (!isVisible) {
    return null;
  }

  const alertClass = `message-alert ${type} ${isVisible ? 'visible' : 'hidden'}`;
  const icon = type === 'success' ? '✓' : '⚠';

  return (
    <div className={alertClass} role="alert" aria-live="polite">
      <div className="alert-content">
        <span className="alert-icon" aria-hidden="true">{icon}</span>
        <span className="alert-message">{message}</span>
      </div>
      <button
        className="alert-close"
        onClick={handleClose}
        aria-label="Cerrar mensaje"
        type="button"
      >
        ×
      </button>
    </div>
  );
};

export default MessageAlert;