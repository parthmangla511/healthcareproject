const express = require("express");
const router = express.Router();
const {
  addNotificationClient,
  removeNotificationClient,
  broadcastNotification,
} = require("../utils/notifications");

// SSE endpoint for receiving notifications
router.get("/notifications/subscribe", (req, res) => {
  // Set headers for Server-Sent Events
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });

  // Add client to notification list
  addNotificationClient(res);

  // Send initial connection message
  res.write("event: connected\ndata: Connected to notification stream\n\n");

  // Handle client disconnect
  req.on("close", () => {
    removeNotificationClient(res);
    res.end();
  });

  // Keep connection alive with heartbeat
  const heartbeat = setInterval(() => {
    if (!res.writableEnded) {
      res.write(": heartbeat\n\n");
    } else {
      clearInterval(heartbeat);
    }
  }, 30000); // Send heartbeat every 30 seconds
});

// Endpoint to send notifications
router.post("/notifications/send", (req, res) => {
  const { title, message, type, data } = req.body;

  if (!title || !message) {
    return res
      .status(400)
      .json({ error: "Title and message are required" });
  }

  const notification = {
    id: Date.now(),
    title,
    message,
    type: type || "info", // info, success, warning, error
    timestamp: new Date(),
    data: data || {},
  };

  broadcastNotification(notification);

  res.json({
    success: true,
    message: "Notification sent",
    notification,
  });
});

module.exports = router;
