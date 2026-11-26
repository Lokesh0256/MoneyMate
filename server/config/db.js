const dns = require("node:dns");

// Use Cloudflare DNS for MongoDB SRV lookup
dns.setServers(["1.1.1.1", "1.0.0.1"]);

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
