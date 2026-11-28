const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
    submitContact,
    getContacts,
    deleteContact,
    updateContact
} = require("../controllers/contactController");

const router = express.Router();

router.post("/", submitContact);

router.get("/", protect, getContacts);

router.delete("/:id", protect, deleteContact);

router.put("/:id", protect, updateContact);

module.exports = router;