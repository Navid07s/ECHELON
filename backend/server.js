
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const mongoose = require("mongoose");
const contactRoutes = require("./routes/contactRoutes");
const authRoutes = require("./routes/authRoutes");
const siteSettingsRoutes = require("./routes/siteSettingsRoutes");

// Load environment variables
// Validate JWT configuration before starting the application
// Load environment variables
dotenv.config();

// Validate JWT configuration before starting the application
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.trim().length < 32) {
    console.error(
        "Startup failed: JWT_SECRET must be set and contain at least 32 characters."
    );
    process.exit(1);
}
// Initialize Express
const app = express();

// Middleware
const allowedOrigins = (
    process.env.CORS_ORIGINS ||
    "http://localhost:5173,http://127.0.0.1:5173"
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Origin not allowed by CORS"));
        }
    })
);
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/contact", contactRoutes);

const contentRoutes = require("./routes/contentRoutes");

app.use("/api/content", contentRoutes);

app.use("/api/settings", siteSettingsRoutes);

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
    await connectDB();

    app.listen(PORT, () => {
        console.log(`ECHELON server running on port ${PORT}`);
    });
};

startServer();
