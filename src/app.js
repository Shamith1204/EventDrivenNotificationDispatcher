const express = require("express");
const eventRoutes = require("./routes/eventRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/v1/events", eventRoutes);

// Invalid Route
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

module.exports = app;