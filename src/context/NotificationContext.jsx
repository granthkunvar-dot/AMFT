/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((message, type = 'info') => {
    setNotification({ message, type, id: Date.now() });
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setNotification(prev => prev && prev.message === message ? null : prev);
    }, 3000);
  }, []);

  const clearNotification = () => setNotification(null);

  const getStyle = (type) => {
    switch (type) {
      case 'success':
        return 'bg-secondary text-on-secondary border border-secondary/20 shadow-lg';
      case 'error':
        return 'bg-error text-on-error border border-error/20 shadow-lg';
      case 'warning':
        return 'bg-[#F59E0B] text-black border border-[#F59E0B]/20 shadow-lg';
      case 'info':
      default:
        return 'bg-surface-container-highest text-on-surface border border-outline shadow-lg';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return 'check_circle';
      case 'error': return 'error';
      case 'warning': return 'warning';
      case 'info':
      default: return 'info';
    }
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      {notification && (
        <div 
          onClick={clearNotification}
          className={`fixed bottom-4 right-4 z-[9999] flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-300 transform translate-y-0 opacity-100 ${getStyle(notification.type)}`}
        >
          <span className="material-symbols-outlined text-[20px]">{getIcon(notification.type)}</span>
          <span className="text-xs font-semibold">{notification.message}</span>
        </div>
      )}
    </NotificationContext.Provider>
  );
};
