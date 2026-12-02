const feedback = require("../models/feedback");

exports.feedbackform = async (req, res) => {
  try {
    const { name, email, rating, phone_number, message } = req.body;

    if (!name || !email || !rating || !phone_number || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const contact = await Contact.create({
      name,
      email,
      rating,
      phone_number,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};