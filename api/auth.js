import { where } from "sequelize";
import User from "../models/User.js";
import bcrypt, { compare } from "bcrypt";
import { createToken } from "../lib/tokenManagement.js";
export const signup = async (req, res) => {
  const { email, username, password, gender } = req.body;
  try {
    console.log(gender);
    if (!email || !username || !password || !gender) {
      return res
        .status(400)
        .json({ success: false, message: "All filed is required" });
    }
    const userExist = await User.findOne({ where: { email: email } });
    if (userExist) {
      return res
        .status(400)
        .json({ success: false, message: "User is already exist" });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      gender,
      password: hashPassword,
    });
    return res.status(201).json({
      success: true,
      message: "User signupSuccessfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All filed is required" });
    }
    const userExist = await User.findOne({ where: { email: email } });
    if (!userExist) {
      return res
        .status(400)
        .json({ success: false, message: "User not exist" });
    }
    const validatePassword = await bcrypt.compare(password, userExist.password);
    if (!validatePassword) {
      return res
        .status(400)
        .json({ success: false, message: "Password not matched" });
    }
    const token = createToken({ id: userExist.id });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      success: true,
      message: "User login successfully",
      name: userExist.username,
      email: userExist.email,
      id: userExist.id,
      token,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error });
  }
};
export const logout = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    return res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error });
  }
};
