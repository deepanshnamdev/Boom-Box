import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
export const isAuth = async (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token)
      return res.status(401).json({
        message: "Please Login",
      });
    const decoded = jwt.verify(token, process.env.Jwt_sec);
    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({
      message: "Login First",
    });
  }
};
