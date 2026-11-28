
const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema(
    {
        about: {
            type: String,
            default: ""
        },
        services: {
            type: String,
            default: ""
        },
        serviceDescriptions: {
    type: [String],
    default: []
},
        contactEmail: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Content", contentSchema);
