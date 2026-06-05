const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Express Server");
});

// GET Route
app.get("/api/message", (req, res) => {
    res.json({
        success: true,
        message: "Hello from Express.js Server"
    });
});

// POST Route
app.post("/api/message", (req, res) => {
    const { name, message } = req.body;

    res.json({
        success: true,
        user: name,
        message: message
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});