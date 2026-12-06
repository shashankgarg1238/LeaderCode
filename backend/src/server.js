const dotenv = require("dotenv");
const app = require("./app");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`🚀 Server is running on http://localhost:${port}`);
});

