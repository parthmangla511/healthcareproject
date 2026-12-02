import React, { useState } from "react";
import { sendNotification } from "../hooks/useNotifications";
import "../css/notificationTest.css";

const NotificationTestPanel: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [customTitle, setCustomTitle] = useState("Test Notification");
  const [customMessage, setCustomMessage] = useState("This is a test message");
  const [customType, setCustomType] = useState<"info" | "success" | "warning" | "error">("info");

  const handleSendNotification = async (
    title: string,
    message: string,
    type: "info" | "success" | "warning" | "error"
  ) => {
    setLoading(true);
    try {
      await sendNotification(title, message, type);
    } catch (error) {
      console.error("Failed to send notification:", error);
      sendNotification("Error", "Failed to send notification", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCustomNotification = async () => {
    await handleSendNotification(customTitle, customMessage, customType);
  };

  return (
    <div className="notification-test-panel">
      <div className="test-panel-container">
        <h2>🔔 Real-Time Notification Test Panel</h2>

        {/* Quick Test Buttons */}
        <section className="test-section">
          <h3>Quick Tests</h3>
          <div className="button-group">
            <button
              className="test-btn test-info"
              onClick={() =>
                handleSendNotification(
                  "Info Alert",
                  "This is an informational notification",
                  "info"
                )
              }
              disabled={loading}
            >
              📘 Info
            </button>
            <button
              className="test-btn test-success"
              onClick={() =>
                handleSendNotification(
                  "Success!",
                  "Operation completed successfully",
                  "success"
                )
              }
              disabled={loading}
            >
              ✅ Success
            </button>
            <button
              className="test-btn test-warning"
              onClick={() =>
                handleSendNotification(
                  "Warning",
                  "Please review this warning message",
                  "warning"
                )
              }
              disabled={loading}
            >
              ⚠️ Warning
            </button>
            <button
              className="test-btn test-error"
              onClick={() =>
                handleSendNotification(
                  "Error",
                  "An error occurred. Please try again.",
                  "error"
                )
              }
              disabled={loading}
            >
              ❌ Error
            </button>
          </div>
        </section>

        {/* Healthcare-Specific Notifications */}
        <section className="test-section">
          <h3>Healthcare Notifications</h3>
          <div className="button-group">
            <button
              className="test-btn test-success"
              onClick={() =>
                handleSendNotification(
                  "Appointment Confirmed",
                  "Your appointment with Dr. Smith is confirmed for tomorrow at 2:00 PM",
                  "success"
                )
              }
              disabled={loading}
            >
              📅 Appointment
            </button>
            <button
              className="test-btn test-info"
              onClick={() =>
                handleSendNotification(
                  "Lab Results Ready",
                  "Your blood test results are now available. Please log in to view details.",
                  "info"
                )
              }
              disabled={loading}
            >
              🧪 Lab Test
            </button>
            <button
              className="test-btn test-warning"
              onClick={() =>
                handleSendNotification(
                  "Medication Reminder",
                  "Don't forget to take your medication at 8:00 PM",
                  "warning"
                )
              }
              disabled={loading}
            >
              💊 Reminder
            </button>
            <button
              className="test-btn test-success"
              onClick={() =>
                handleSendNotification(
                  "Booking Confirmed",
                  "Your ambulance has been booked. ETA: 5 minutes",
                  "success"
                )
              }
              disabled={loading}
            >
              🚑 Booking
            </button>
          </div>
        </section>

        {/* Custom Notification */}
        <section className="test-section">
          <h3>Custom Notification</h3>
          <div className="custom-form">
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Notification title"
              />
            </div>
            <div className="form-group">
              <label>Message:</label>
              <textarea
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Notification message"
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Type:</label>
              <select
                value={customType}
                onChange={(e) =>
                  setCustomType(e.target.value as "info" | "success" | "warning" | "error")
                }
              >
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
              </select>
            </div>
            <button
              className="test-btn test-custom"
              onClick={handleCustomNotification}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Custom"}
            </button>
          </div>
        </section>

        {/* Bulk Test */}
        <section className="test-section">
          <h3>Stress Test</h3>
          <div className="button-group">
            <button
              className="test-btn test-warning"
              onClick={async () => {
                setLoading(true);
                for (let i = 1; i <= 5; i++) {
                  setTimeout(() => {
                    sendNotification(
                      `Notification ${i}`,
                      `This is test notification number ${i}`,
                      ["info", "success", "warning", "error"][i % 4] as any
                    );
                  }, i * 500);
                }
                setTimeout(() => setLoading(false), 3000);
              }}
              disabled={loading}
            >
              Send 5 Notifications
            </button>
          </div>
        </section>

        {/* Instructions */}
        <section className="test-section instructions">
          <h3>ℹ️ Instructions</h3>
          <ul>
            <li>Click any button to send a test notification</li>
            <li>Notifications appear in the top-right corner</li>
            <li>Each notification auto-dismisses after 5 seconds</li>
            <li>Click the × button to manually dismiss</li>
            <li>Open this page in multiple browser windows to test broadcasting</li>
            <li>Check browser console for connection logs</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default NotificationTestPanel;
