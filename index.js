require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 8080;
const path = require("path");
const methodOverride = require("method-override");

// Import database config (initializes connection)
require("./config/database");

// Import routes
const homeRoutes = require("./routes/homeRoutes");
const userRoutes = require("./routes/userRoutes");

// Middleware
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Routes
app.use("/", homeRoutes);
app.use("/user", userRoutes);

// 404 Error Handler
app.use((req, res, next) => {
  res.status(404).render("error.ejs", {
    message: "Page not found",
    statusCode: 404,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).render("error.ejs", {
    message: err.message || "Internal server error",
    statusCode: err.status || 500,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on PORT ${PORT}`);
  console.log(`📍 Access the app at http://localhost:${PORT}`);
});
