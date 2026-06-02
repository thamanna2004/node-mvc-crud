const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error("Missing MONGO_URI in .env");
      process.exit(1);
    }

    // If MongoDB isn't running yet, keep retrying briefly instead of crashing immediately.
    const maxAttempts = 10;
    const retryDelayMs = 3000;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await mongoose.connect(mongoUri);
        console.log("MongoDB Connected");
        return;
      } catch (error) {
        console.error(
          `MongoDB connection failed (attempt ${attempt}/${maxAttempts}): ${error.message}`
        );
        if (attempt < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
        }
      }
    }

    console.error(
      "Failed to connect to MongoDB after retries. Start MongoDB (mongod) or update MONGO_URI in .env."
    );
    process.exit(1);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;