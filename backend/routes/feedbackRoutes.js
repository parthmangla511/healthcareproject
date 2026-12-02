const express = require("express");
const router = express.Router();

const { feedbackform } = require("../controllers/feedbackController");

router.post("/feedback", feedbackform);

module.exports = router;