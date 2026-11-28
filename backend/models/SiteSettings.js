
const mongoose = require("mongoose");

const siteSettingsSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            default: ""
        },
        contactEmail: {
            type: String,
            default: ""
        },
        phone: {
            type: String,
            default: ""
        },
        address: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
