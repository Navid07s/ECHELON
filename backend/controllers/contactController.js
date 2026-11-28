const Contact = require("../models/contact");

const submitContact = async (req, res) => {
    try {
        const {
            name,
            companyName,
            email,
            contactNumber,
            supportMessage
        } = req.body;

        if (!name || !companyName || !email || !contactNumber || !supportMessage) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const newContact = new Contact({
            name,
            companyName,
            email,
            contactNumber,
            supportMessage
        });

        await newContact.save();

        res.status(201).json({
            success: true,
            message: "Contact enquiry submitted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({
    success: true,
    count: contacts.length,
    data: contacts
});

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findByIdAndDelete(id);
        if (!contact) {
    return res.status(404).json({
        success: false,
        message: "Contact enquiry not found"
    });
}
res.status(200).json({
    success: true,
    message: "Contact enquiry deleted successfully"
});
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

const updateContact = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!["New", "In Progress", "Resolved"].includes(status)) {
    return res.status(400).json({
        success: false,
        message: "Invalid contact status"
    });
}
const contact = await Contact.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
);
if (!contact) {
    return res.status(404).json({
        success: false,
        message: "Contact enquiry not found"
    });
}
res.status(200).json({
    success: true,
    message: "Contact status updated successfully",
    data: contact
});
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

module.exports = {
    submitContact,
    getContacts,
    deleteContact,
    updateContact
};