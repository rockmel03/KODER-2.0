import dotenv from "dotenv";

dotenv.config();

const _config = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
    EMAIL_USER: process.env.EMAIL_USER,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    REFRESH_TOKEN: process.env.REFRESH_TOKEN,
    RABBITMQ_URI: process.env.RABBITMQ_URI,
  };
  
  export default Object.freeze(_config);
