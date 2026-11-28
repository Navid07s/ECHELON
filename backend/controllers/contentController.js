const Content = require("../models/Content");

// Get website content
const getContent = async (req, res) => {
    try {
        let content = await Content.findOne();

        if (!content) {
    return res.status(200).json({
        success: true,
        data: {
            about: "",
            services: "",
            contactEmail: ""
        }
    });
}

        res.status(200).json({
            success: true,
            data: content
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update website content
const updateContent = async (req, res) => {
    try {

        const {
    about,
    services,
    contactEmail,
    serviceDescriptions
} = req.body;

        let content = await Content.findOne();

        if (!content) {
            content = await Content.create({
    about,
    services,
    contactEmail,
    serviceDescriptions
});
        } else {
            content.about = about;
            content.services = services;
            content.contactEmail = contactEmail;
            content.serviceDescriptions = serviceDescriptions;

            await content.save();
        }

        res.status(200).json({
            success: true,
            message: "Content updated successfully",
            data: content
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getContent, updateContent };
