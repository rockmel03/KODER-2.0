import User from "../models/user.model.js";
import config from "../config/config.js";
import { publishMessage } from "../broker/rabbit.js";

export const register = async (req, res) => {
  const {
    username,
    email,
    password,
    fullname: { firstname, lastname },
  } = req.body;

  try {
    const isExisting = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (isExisting)
      return res
        .status(400)
        .json({ error: "Username or email already exists" });

    const user = await User.create({
      username,
      email,
      password,
      fullName: { firstname, lastname },
    });

    const accessToken = await user.generateAccessToken();

    await publishMessage("AUTHENTICATION_NOTIFICATION_USER.REGISTERED", {
      email: user.email,
      fullName: `${user.fullName.firstName} ${user.fullName.lastName}`,
      username: user.username,
    });

    res.cookie("token", accessToken);
    return res.status(201).json({
      data: {
        user,
        accessToken,
      },
      message: "user registered successfully",
    });
  } catch (error) {
    return res.status(500).json({
      error:
        config.NODE_ENV === "development"
          ? error.message
          : "Internal server error",
    });
  }
};

export const googleAuthCallback = async (req, res) => {
  const {
    id,
    emails: [email],
    name: { givenName: firstName, familyName: lastName },
  } = req.user;

  const username =
    email.value.split("@")[0] + Math.floor(Math.random() * 10000);

  const existingUser = await User.findOne({
    $or: [{ googleId: id }, { email: email.value }],
  });

  if (existingUser) {
    const accessToken = await existingUser.generateAccessToken();

    res.cookie("token", accessToken);

    return res.status(200).json({
      message: "Google authentication successful",
      data: {
        user: existingUser,
        accessToken,
      },
    });
  }

  const user = await User.create({
    username,
    email: email.value,
    googleId: id,
    fullName: { firstName, lastName },
  });

  const accessToken = await user.generateAccessToken();

  res.cookie("token", accessToken);

  await publishMessage("AUTHENTICATION_NOTIFICATION_USER.REGISTERED", {
    email: user.email,
    fullName: `${user.fullName.firstName} ${user.fullName.lastName}`,
    username: user.username,
  });

  return res.status(201).json({
    message: "Google authentication successful",
    data: {
      user,
      accessToken,
    },
  });
};

export const login = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const user = await User.findOne({ $or: [{ username }, { email }] });

    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid)
      return res.status(401).json({ error: "Invalid credentials" });

    const accessToken = await user.generateAccessToken();

    res.cookie("token", accessToken);

    return res.status(200).json({
      data: {
        user,
        accessToken,
      },
      message: "user logged in successfully",
    });
  } catch (error) {
    return res.status(500).json({
      error:
        config.NODE_ENV === "development"
          ? error.message
          : "Internal server error",
    });
  }
};
