import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import corsOptions from "./config/corsOptions.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(morgan("dev"));

//routes imports
import userRoutes from "./routes/user.routes.js";
import morgan from "morgan";

app.use("/api/v1/users", userRoutes);

//global error handler
app.use(errorHandler);

export default app;
