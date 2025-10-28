import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";
dotenv.config();
export const createToken = ({id}) => {
  const token =jwt.sign({ id }, process.env.JWT_SECRET);
  return token;
};

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1];
  if (!token) {
    return res.status(400).json({ success: false, message: "Token not exist" });
  }
  const decodeToke = jwt.verify(token, process.env.JWT_SECRET);
  const { id } = decodeToke;
  const userExist = await User.findByPk(id);
  if (!userExist) {
    return res.status(400).json({ success: true, message: "Token not exist" });
  }
  req.user = userExist;
  next();
};
