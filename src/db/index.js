import mongoose from "mongoose";
import { DB_NAME } from "../utils/constants.js";

const connectDB = async () => {
  try {
    const connectionInstances = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(`MongoDB Connected: ${connectionInstances.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`,error);
    process.exit(1);
  }
};

export default connectDB;
