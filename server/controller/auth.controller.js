import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt, { hash } from "bcrypt";

export const LoginUser = async (req, res) => {
  // res.send("Hello from the auth controller - Login!");

  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password must be filled" });
    }

    const currentUser = await User.findOne({ email: email });

    if (!currentUser) {
      return res.status(400).json({ message: "User is not registered" });
    }

    const comparePassword = await bcrypt.compare(
      password,
      currentUser.password,
    );

    if (!comparePassword) {
      return res.status(400).json({ message: "Password is incorrect" });
    }

    generateToken(res, currentUser._id);

    res.status(201).json({
      message: "User logged in successfully",
      user: {
        id: currentUser._id,
        name: currentUser.name,
        email: currentUser.email,
      },
    });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

export const RegisterUser = async (req, res) => {
  try {
    const { name, email, password, role, createdBy, isActive } = req.body;

    const userExists = await User.findOne({ email: email });
    if (userExists) {
      return res.status(400).json({
        message: "User already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      createdBy,
      isActive,
    });

    generateToken(res, newUser._id);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }

    return res.status(500).json({ message: err.message });
  }
};

export const LogoutUser = (req, res) => {
  res.send("Hello from the auth controller! - Logout!");
};

export const Me = (req, res) => {
  res.send("Hello from the auth controller! - Me!");
};

export const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 3 * 24 * 60 * 60 * 1000,
  });
};
