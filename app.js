
const express = require("express");

const app = express();

app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.send("Hello from GitHub Actions!");
});

// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Application is healthy - feature testing"
    });
});

module.exports = app;
