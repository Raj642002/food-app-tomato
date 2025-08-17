import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Db connected");
  } catch (error) {
    console.error("❌ Db connection failed:", error.message);
    process.exit(1);
  }
};
