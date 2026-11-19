const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const Admin = require("./models/admin");

dotenv.config();

const adminName = process.env.ADMIN_NAME;
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;


const createAdmin = async () => {
    try {
        if (!adminName || !adminEmail || !adminPassword) {
    throw new Error("Admin environment variables are missing.");
        }
    const normalizedEmail = adminEmail.trim().toLowerCase();
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected!");

       const existingAdmin = await Admin.findOne({
    email: normalizedEmail
});

        if (existingAdmin) {
            console.log("Admin account already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(
    adminPassword,
    12
);

        await Admin.create({
            name: adminName,
            email: normalizedEmail,
           password: hashedPassword,
            role: "admin"
        });

        console.log("Admin account created successfully!");

    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();