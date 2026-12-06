const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
    try {
        try {
            dns.setServers(["8.8.8.8", "1.1.1.1"]);
        } catch (dnsErr) {
            console.warn("DNS server override warning:", dnsErr.message);
        }

        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("❌ Database Connection Failed");
        console.error(error.message);

        process.exit(1); //stops the server if there is a database connection error
    }
};

module.exports = connectDB;