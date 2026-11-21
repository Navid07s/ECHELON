const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const mongoose = require("mongoose");
const contactRoutes = require("./routes/contactRoutes");
const authRoutes = require("./routes/authRoutes");

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/contact", contactRoutes);


// Test route
app.get("/", (req, res) => {
    res.send("ECHELON Backend API is running!");
});

app.get("/api/health", (req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        success: isConnected,
        message: "ECHELON API health check",
        database: isConnected ? "Connected" : "Disconnected"
    });
});


// Server configuration
const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`ECHELON server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start ECHELON server:", error.message);
        process.exit(1);
    }
};

startServer();
