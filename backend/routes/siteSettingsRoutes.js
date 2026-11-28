
const express = require("express");
const router = express.Router();

const {
    getSiteSettings,
    updateSiteSettings
} = require("../controllers/siteSettingsController");

const protect = require("../middleware/authMiddleware");

// Get website settings (Public)
router.get("/", getSiteSettings);

// Update website settings (Admin only)
router.put("/", protect, updateSiteSettings);

module.exports = router;
