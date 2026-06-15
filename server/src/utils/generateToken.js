import jwt from "jsonwebtoken";
import config from "../config/config.js";


export const generateAccessToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
  }
  return jwt.sign(payload, config.ACCESS_TOKEN_SECRET, { expiresIn: "30m" });
}

export const generateRefreshToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
  }
  return jwt.sign(payload, config.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });
}