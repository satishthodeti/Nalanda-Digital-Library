import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectToDatabase() {
  const mongoUri = env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined in environment variables.");
  }

  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(mongoUri, {
      dbName: env.MONGODB_DB || undefined,
      autoIndex: true, // builds indexes
      maxPoolSize: 10, // maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // throw error after 5s if no server is found
      socketTimeoutMS: 45000, // close sockets after 45s of inactivity
    });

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
