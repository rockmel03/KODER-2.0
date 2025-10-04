import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import passport from "passport";
import GoogleStrategy from "passport-google-oidc";
import config from "./config/config.js";

import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));
app.use(cookieParser());

app.use(passport.initialize());

passport.use(
  new GoogleStrategy({
    clientID: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    callbackURL: "/api/auth/google/callback",
  }),
  (accessToken, refreshToken, profile, done) => {
    // Here, you would typically find or create a user in your database
    // For this example, we'll just return the profile
    return done(null, profile);
  }
);

app.get("/", (req, res) => res.send("Hello World!"));
app.use("/api/auth", authRoutes);

export default app;
