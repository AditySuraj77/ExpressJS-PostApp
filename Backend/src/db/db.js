const mongoose = require("mongoose");

async function connectDB() {
    try {
        const conn = await mongoose.connect("mongodb://localhost:27017/Posts");
        console.log(`Connected to DB ${conn.connection.host}`);
    } catch (error) {
        console.error("Failed to connect to DB:", error.message);
    }
}

module.exports = connectDB;