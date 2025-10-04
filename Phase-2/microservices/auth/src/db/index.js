import mongoose from "mongoose";
import config from "../config/config.js";

export async function connectDB() {
  try {
    const res = await mongoose.connect(config.MONGO_URI);
    console.log(`Connected to Database`);
    console.log(`MongoDB connected on host : ${res.connection.host}`);
  } catch (error) {
    console.log(`failed to connect database`);
    throw error;
  }
}
