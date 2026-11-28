const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    companyName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    contactNumber: {
    type: String,
    required: true,
    trim: true
},
    supportMessage: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: ["New", "In Progress", "Resolved"],
        default: "New"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Contact", contactSchema);