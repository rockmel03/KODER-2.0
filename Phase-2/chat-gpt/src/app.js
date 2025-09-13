import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { WHITELISTED_ORIGINS } from "./constants.js";

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: function (origin, cb) {
      if (WHITELISTED_ORIGINS.indexOf(origin) !== -1) {
        cb(null, origin);
      } else {
        cb(new Error("Not Allowed By CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    optionsSuccessStatus: 200,
  })
);
app.use(cookieParser());

//routes

export default app;
