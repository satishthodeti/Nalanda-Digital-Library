import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectToDatabase() {
  const mongoUri = env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined in environment variables.");
  }

  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(mongoUri);

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    if (error.name === "MongoNetworkError") {
      console.error("❌ Network error while connecting to MongoDB:", error.message);
    } else if (error.name === "MongooseServerSelectionError") {
      console.error("❌ Could not connect to MongoDB server:", error.message);
    } else if (error.name === "MongoParseError") {
      console.error("❌ Invalid MongoDB connection string:", error.message);
    } else {
      console.error("❌ MongoDB connection error:", error.message);
    }

    // Optional: Exit process if DB connection is critical
    process.exit(1);
  }

  mongoose.connection.on("error", (err) => {
    console.error("⚠️ MongoDB connection error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("⚠️ MongoDB disconnected. Trying to reconnect...");
  });
}
