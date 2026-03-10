const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes=require("./routes/adminRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// authentication routes
app.use("/api", authRoutes);

// protected dashboard routes
app.use("/api", dashboardRoutes);

app.use("/api", userRoutes);
app.use("/api", analyticsRoutes);
app.use("/api",adminRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});