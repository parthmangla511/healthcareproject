const express = require("express");
const router = express.Router();

const {
  bookDemo,
  getDemoBookings,
  getDemoBookingById,
  updateDemoBooking,
  deleteDemoBooking,
} = require("../controllers/demoController");

router.post("/demo", bookDemo);
router.get("/demo", getDemoBookings);
router.get("/demo/:id", getDemoBookingById);
router.put("/demo/:id", updateDemoBooking);
router.delete("/demo/:id", deleteDemoBooking);

module.exports = router;