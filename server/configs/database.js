import mongoose from "mongoose";
import "dotenv/config";

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);
    if (!connect) {
      console.log("Database connection failed!");
    }
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection failed");
    console.log(error);
    process.exit(1);
  }
};

export default connectDB;
