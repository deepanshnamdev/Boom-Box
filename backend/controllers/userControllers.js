import sendMail from "../middlewares/sendMail.js";
import { User } from "../models/User.js";
import jwt from "jsonwebtoken";
export const loginUser = async (req, res) => {
  try {
    const { email } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        email,
      });
    }
    const otp = Math.floor(Math.random() * 1000000);
    const verifyToken = jwt.sign(
      { _id: user._id, otp },
      process.env.Activatuion_sec,
      {
        expiresIn: "5m",
      }
    );

    await sendMail(email, "Boom-Box", otp);
    res.json({
      message: "OTP send to your mail",
      verifyToken,
    });
  } catch (error) {
    // console.log("error");
    res.status(500).json({
      message: error.message,
    });
  }
};
export const verifyuser = async (req, res) => {
  try {
    const { otp, verifyToken } = req.body;
    const verify = jwt.verify(verifyToken, process.env.Activatuion_sec);
    if (!verify)
      return res.status(400).json({
        message: "OTP Expired",
      });
    if (String(verify.otp) !== String(otp))
      return res.status(400).json({
        message: "Wrong OTP",
      });

    const token = jwt.sign({ _id: verify._id }, process.env.Jwt_sec, {
      expiresIn: "5d",
    });
    res.json({
      message: "Logged in successfully",
      user: verify.user,
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const myProfile = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        message: "Unauthorized: User not authenticated",
      });
    }
    res.status(200).json(req.user);
  } catch (error) {
    console.error("myProfile error:", error);
    res.status(500).json({ message: error.message });
  }
};
