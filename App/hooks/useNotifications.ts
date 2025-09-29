
import { useState, useCallback } from 'react';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  duration?: number;
}

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((notification: Omit<Notification, 'id'>) => {
    const id = Date.now().toString();
    const newNotification = { ...notification, id };
    
    setNotifications(prev => [...prev, newNotification]);
    
    // Auto remove after duration
    setTimeout(() => {
      removeNotification(id);
    }, notification.duration || 5000);
    
    return id;
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Mock smart notifications for demo
  const triggerSmartNotifications = useCallback(() => {
    const smartNotifications = [
      {
        message: "⚡ Peak hour alert: Consider reducing energy usage for the next 2 hours",
        type: 'warning' as const,
        duration: 8000,
      },
      {
        message: "🌱 Great job! You've saved 15% more energy than last week",
        type: 'success' as const,
        duration: 6000,
      },
      {
        message: "💡 Tip: Your solar panels are producing excess energy. Consider storing it in batteries.",
        type: 'info' as const,
        duration: 7000,
      },
    ];

    smartNotifications.forEach((notification, index) => {
      setTimeout(() => {
        addNotification(notification);
      }, index * 2000);
    });
  }, [addNotification]);

  return {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications,
    triggerSmartNotifications,
  };
};
