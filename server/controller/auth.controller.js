import User from "../models/user.js";

export const LoginUser = (req, res) => {
  res.send("Hello from the auth controller - Login!");
};

export const RegisterUser = async (req, res) => {
  // res.send("Hello from the auth controller - Register!");
  try {
    const { name, email, password, role, createdBy, isActive } = req.body;

    const newUser = await User.create({
      name,
      email,
      password,
      role,
      createdBy,
      isActive,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
  }
};

export const LogoutUser = (req, res) => {
  res.send("Hello from the auth controller! - Logout!");
};

export const Me = (req, res) => {
  res.send("Hello from the auth controller! - Me!");
};
