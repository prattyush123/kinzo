import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell, BookOpen, Timer, AlertTriangle } from 'lucide-react';

export interface Notification {
  id: string;
  type: 'study' | 'achievement' | 'warning' | 'info';
  title: string;
  message: string;
  icon?: React.ReactNode;
  duration?: number;
}

interface NotificationSystemProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

const notificationIcons = {
  study: <BookOpen className="w-5 h-5" />,
  achievement: <Bell className="w-5 h-5" />,
  warning: <AlertTriangle className="w-5 h-5" />,
  info: <Timer className="w-5 h-5" />,
};

const notificationColors = {
  study: 'from-[#5EB8F5] to-[#7EC8F7]',
  achievement: 'from-[#A8E6CF] to-[#C1EDDB]',
  warning: 'from-[#FF6B6B] to-[#FF8E8E]',
  info: 'from-[#FFD97D] to-[#FFE29E]',
};

export function NotificationSystem({ notifications, onDismiss }: NotificationSystemProps) {
  return (
    <div className="fixed top-6 left-0 right-0 z-[60] flex flex-col items-center gap-3 pointer-events-none px-4">
      <AnimatePresence>
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onDismiss={onDismiss}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

function NotificationCard({ notification, onDismiss }: { notification: Notification; onDismiss: (id: string) => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(notification.id), 300);
    }, notification.duration || 5000);

    return () => clearTimeout(timer);
  }, [notification, onDismiss]);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="pointer-events-auto w-full max-w-md"
    >
      <div
        className={`bg-gradient-to-br ${notificationColors[notification.type]} rounded-[20px] shadow-2xl p-4 backdrop-blur-lg`}
      >
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
            {notification.icon || notificationIcons[notification.type]}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-white mb-1">{notification.title}</h4>
            <p className="text-sm text-white/90">{notification.message}</p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => onDismiss(notification.id), 300);
            }}
            className="flex-shrink-0 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// Hook to manage notifications
export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (notification: Omit<Notification, 'id'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString() + Math.random(),
    };
    setNotifications(prev => [...prev, newNotification]);
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return {
    notifications,
    addNotification,
    dismissNotification,
  };
}
