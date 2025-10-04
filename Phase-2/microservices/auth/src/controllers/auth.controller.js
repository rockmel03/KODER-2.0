import User from "../models/user.model.js";
import config from "../config/config.js";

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

export const login = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const user = await User.findOne({ $or: [{ username }, { email }] });

    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid)
      return res.status(401).json({ error: "Invalid credentials" });

    const accessToken = await user.generateAccessToken();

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
