
const SiteSettings = require("../models/SiteSettings");

// Get website settings
const getSiteSettings = async (req, res) => {
    try {
        let settings = await SiteSettings.findOne();

        if (!settings) {
            return res.status(200).json({
                success: true,
                data: {
                    companyName: "",
                    contactEmail: "",
                    phone: "",
                    address: ""
                }
            });
        }

        res.status(200).json({
            success: true,
            data: settings
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update website settings
const updateSiteSettings = async (req, res) => {
    try {
        const {
            companyName,
            contactEmail,
            phone,
            address
        } = req.body;

        let settings = await SiteSettings.findOne();

        if (!settings) {
            settings = await SiteSettings.create({
                companyName,
                contactEmail,
                phone,
                address
            });
        } else {
            settings.companyName = companyName;
            settings.contactEmail = contactEmail;
            settings.phone = phone;
            settings.address = address;

            await settings.save();
        }

        res.status(200).json({
            success: true,
            message: "Site settings updated successfully",
            data: settings
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getSiteSettings,
    updateSiteSettings
};
