import React, { useEffect, useState } from "react";
import "../css/notifications.css";

interface Notification {
  id: number;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: string;
  data?: any;
}

const NotificationContainer: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const unreadCount = notifications.length;

  const togglePanel = () => setPanelOpen((prev) => !prev);
  const closePanel = () => setPanelOpen(false);

  const getNotificationIcon = (type: "info" | "success" | "warning" | "error"): React.ReactNode => {
    switch (type) {
      case "success":
        return <span className="notification-icon">✅</span>;
      case "warning":
        return <span className="notification-icon">⚠️</span>;
      case "error":
        return <span className="notification-icon">❌</span>;
      case "info":
      default:
        return <span className="notification-icon">ℹ️</span>;
    }
  };

  useEffect(() => {
    // track timers so we can clear them on unmount
    const timers = new Map<number, number>();

    const handleNotification = (event: Event) => {
      const customEvent = event as CustomEvent<any>;
      const incoming = customEvent.detail || {};

      const id = Number(incoming.id ?? Date.now());
      const timestamp = incoming.timestamp ?? new Date().toISOString();

      const notification: Notification = {
        id,
        title: incoming.title ?? "",
        message: incoming.message ?? "",
        type: (incoming.type as Notification['type']) ?? "info",
        timestamp,
        data: incoming.data,
      };

      setNotifications((prev) => [...prev, notification]);

      // Auto-remove notification after 5 seconds
      const timerId = window.setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
        timers.delete(id);
      }, 5000);

      timers.set(id, timerId);
    };

    window.addEventListener("notification", handleNotification as EventListener);

    return () => {
      window.removeEventListener("notification", handleNotification as EventListener);
      // clear any outstanding timers
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
    };
  }, []);

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // For quick local testing without backend
  const sendLocalTest = (type: Notification['type']) => {
    const test = {
      id: Date.now(),
      title: `${type.toUpperCase()} Test`,
      message: `This is a ${type} test notification`,
      type,
      timestamp: new Date().toISOString(),
    };
    window.dispatchEvent(new CustomEvent("notification", { detail: test }));
  };

  return (
    <>
      <div className="notification-center">
        <button
          type="button"
          className={`notification-center-button ${panelOpen ? "open" : ""}`}
          onClick={togglePanel}
          aria-label={panelOpen ? "Close notifications" : "Open notifications"}
        >
          <span className="notification-center-icon">🔔</span>
          {unreadCount > 0 && (
            <span className="notification-center-badge">{unreadCount}</span>
          )}
        </button>

        {panelOpen && (
          <div className="notification-panel" role="dialog" aria-label="All notifications">
            <div className="notification-panel-header">
              <span>All notifications</span>
              <button
                type="button"
                className="notification-panel-close"
                onClick={closePanel}
                aria-label="Close notification panel"
              >
                ×
              </button>
            </div>
            {notifications.length === 0 ? (
              <div className="notification-empty">No notifications yet</div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`notification notification-${notification.type}`}
                >
                  <div className="notification-content">
                    {getNotificationIcon(notification.type)}
                    <div className="notification-text">
                      <h4 className="notification-title">{notification.title}</h4>
                      <p className="notification-message">{notification.message}</p>
                      <span className="notification-time">
                        {new Date(notification.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                  <button
                    className="notification-close"
                    onClick={() => removeNotification(notification.id)}
                    aria-label="Close notification"
                  >
                    <span className="notification-close-icon">×</span>
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <div className="notification-container">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`notification notification-${notification.type}`}
          >
            <div className="notification-content">
              {getNotificationIcon(notification.type)}
              <div className="notification-text">
                <h4 className="notification-title">{notification.title}</h4>
                <p className="notification-message">{notification.message}</p>
                <span className="notification-time">
                  {new Date(notification.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
            <button
              className="notification-close"
              onClick={() => removeNotification(notification.id)}
              aria-label="Close notification"
            >
              <span className="notification-close-icon">×</span>
            </button>
          </div>
        ))}
      </div>
      {/* Local test buttons for quick verification */}
      <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 10000 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => sendLocalTest("info")} className="test-btn">Info</button>
          <button onClick={() => sendLocalTest("success")} className="test-btn">Success</button>
          <button onClick={() => sendLocalTest("warning")} className="test-btn">Warning</button>
          <button onClick={() => sendLocalTest("error")} className="test-btn">Error</button>
        </div>
      </div>
    </>
  );
}

export default NotificationContainer;
