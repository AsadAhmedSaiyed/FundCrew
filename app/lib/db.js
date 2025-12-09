import mongoose from "mongoose";

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("📦 MongoDB Connected");
  }
};
