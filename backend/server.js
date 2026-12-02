const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const contactRoute = require("./routes/contactRoutes");
const demoRoute = require("./routes/demoRoutes");
const ambulanceRoute = require("./routes/ambulanceRoutes");
const airplaneRoute=require("./routes/airplaneRoutes");
const vaccinationRoute=require("./routes/vaccinationRoutes");
const labTestRoute = require("./routes/labTestRoutes");
const pharmacyRoute = require("./routes/pharmacyRoutes");
const bookRoute = require("./routes/bookRoutes");
const nearestRoute = require("./routes/nearestRoutes");
const notificationRoute = require("./routes/notificationRoutes");
const feedbackRoute = require("./routes/feedbackRoutes");

const app = express();
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/healthcare";

app.use(cors());
app.use(express.json());

mongoose
  .connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    console.error("Start MongoDB locally or set MONGO_URI to a reachable database instance.");
  });

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    mongo: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api", userRoutes);
app.use("/api", contactRoute);
app.use("/api", demoRoute);
app.use("/api", ambulanceRoute);
app.use("/api", airplaneRoute);
app.use("/api", vaccinationRoute);
app.use("/api", labTestRoute);
app.use("/api", pharmacyRoute);
app.use("/api", bookRoute);
app.use("/api", nearestRoute);
app.use("/api", notificationRoute);
app.use("/api", feedbackRoute);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
