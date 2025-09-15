import mongoose from "mongoose";
import logger from "../config/logger.js";

export async function connectDB() {
  try {
    const response = await mongoose.connect(`${process.env.MONGODB_URI}`);

    logger.info(
      `Database connect successfully! host: ${response.connection.host}`
    );
  } catch (error) {
    logger.error("Failed to connect Database");
    throw error;
  }
}
