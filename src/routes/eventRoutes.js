const express = require("express");
const router = express.Router();
const { createEvent } = require("../controllers/eventController");

// POST /api/v1/events
router.post("/", createEvent);

module.exports = router;