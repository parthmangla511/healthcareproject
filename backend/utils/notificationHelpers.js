const { broadcastNotification } = require("./notifications");

/**
 * Send a notification to all connected clients
 * @param {string} title - Notification title
 * @param {string} message - Notification message
 * @param {string} type - Notification type (info, success, warning, error)
 * @param {object} data - Additional data to include in notification
 */
const notifyClients = (
  title,
  message,
  type = "info",
  data = {}
) => {
  const notification = {
    id: Date.now(),
    title,
    message,
    type,
    timestamp: new Date(),
    data,
  };

  broadcastNotification(notification);
  return notification;
};

/**
 * Send a booking confirmation notification
 * @param {string} bookingId - The booking ID
 * @param {string} patientName - Patient name
 * @param {string} serviceType - Type of service booked
 */
const notifyBookingConfirmed = (bookingId, patientName, serviceType) => {
  return notifyClients(
    "Booking Confirmed",
    `${patientName} has successfully booked ${serviceType}`,
    "success",
    { bookingId, patientName, serviceType }
  );
};

/**
 * Send an appointment reminder notification
 * @param {string} patientName - Patient name
 * @param {string} appointmentTime - Appointment time
 * @param {string} appointmentType - Type of appointment
 */
const notifyAppointmentReminder = (patientName, appointmentTime, appointmentType) => {
  return notifyClients(
    "Appointment Reminder",
    `Reminder: ${patientName}, you have a ${appointmentType} appointment at ${appointmentTime}`,
    "info",
    { patientName, appointmentTime, appointmentType }
  );
};

/**
 * Send an emergency alert notification
 * @param {string} alertType - Type of emergency
 * @param {string} location - Location of emergency
 */
const notifyEmergencyAlert = (alertType, location) => {
  return notifyClients(
    "Emergency Alert",
    `${alertType} reported at ${location}. Emergency services dispatched.`,
    "error",
    { alertType, location }
  );
};

/**
 * Send a lab test result notification
 * @param {string} patientName - Patient name
 * @param {string} testName - Name of the lab test
 * @param {string} result - Test result summary
 */
const notifyLabTestResult = (patientName, testName, result) => {
  return notifyClients(
    "Lab Test Results",
    `${patientName}, your ${testName} results are ready. ${result}`,
    "success",
    { patientName, testName, result }
  );
};

/**
 * Send a generic notification
 * @param {string} title - Notification title
 * @param {string} message - Notification message
 * @param {string} type - Notification type
 * @param {object} data - Additional data
 */
const sendNotification = (title, message, type = "info", data = {}) => {
  return notifyClients(title, message, type, data);
};

module.exports = {
  notifyClients,
  notifyBookingConfirmed,
  notifyAppointmentReminder,
  notifyEmergencyAlert,
  notifyLabTestResult,
  sendNotification,
};
