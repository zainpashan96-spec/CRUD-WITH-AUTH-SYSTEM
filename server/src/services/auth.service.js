import Auth from "../models/auth.model.js";
import bcrypt from "bcrypt";
import { generateOtp, generateOtpHtml } from "../utils/generateOtp.js";
import crypto from "crypto";
import EmailOtp from "../models/otp.model.js";
import { sendMail } from "./otp.service.js";
import Session from "../models/session.model.js";
import { generateAccessToken, generateRefreshToken } from "../utils/generateToken.js";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import { googleClient } from "../utils/googleClient.js";

// Sign up
export const registerService = async (userData) => {
  const { name, email, password, confirmPassword } = userData;

  if (!name || !email || !password || !confirmPassword) {
    throw new Error("All fields are required");
  }

  if (password !== confirmPassword) {
    throw new Error("Password and confirm passsword do not match");
  }

  const userExist = await Auth.findOne({ email });

  if (userExist) {
    throw new Error("User already found");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await Auth.create({
    name,
    email,
    password: hashedPassword,
    isVerified: false,
  })

  const otp = generateOtp();
  const html = generateOtpHtml(otp);

  const otpHashed = crypto.createHash("sha256").update(otp.toString()).digest("hex");

  await EmailOtp.create({
    userId: newUser._id,
    email: newUser.email,
    otpHash: otpHashed,
  })

  await sendMail(email, "Email verification", `Your OTP code is ${otp}`, html);
  return newUser;
}

// Verify OTP
export const verifyOtpService = async (otp) => {

  const hashedOtp = crypto.createHash("sha256").update(otp.toString()).digest("hex");

  const userExist = await EmailOtp.findOne({
    otpHash: hashedOtp,
  })

  if (!userExist) {
    throw new Error("Invalid OTP");
  }

  const findUser = await Auth.findOne({
    email: userExist.email,
  })

  findUser.isVerified = true;
  await findUser.save();

  await EmailOtp.deleteMany({
    userId: userExist._id,
  })
}

// login
export const loginService = async (userData, ip, userAgent) => {
  const { email, password } = userData;

  if (!email || !password) {
    throw new Error("All fields are required");
  }

  const userExist = await Auth.findOne({ email });

  if (!userExist) {
    throw new Error("User not found");
  }

  const isPasswordValid = await bcrypt.compare(password, userExist.password);

  if (!isPasswordValid) {
    throw new Error("Password is not correct");
  }

  const accessToken = generateAccessToken(userExist);
  const refreshToken = generateRefreshToken(userExist);

  const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  await Session.create({
    userId: userExist._id,
    refreshTokenHash: refreshTokenHash,
    ip: ip,
    userAgent: userAgent,
  })

  const tokens = {
    accessToken,
    refreshToken,
  }

  return tokens;
}

// Refresh Token Service 
export const refreshTokenService = async (refreshToken) => {

  if (!refreshToken) {
    throw new Error("Token missing");
  }

  const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);

  const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  console.log(decoded);
  console.log(decoded.id);
  console.log(decoded.email);

  const session = await Session.findOne({
    userId: decoded.id,
    refreshTokenHash: refreshTokenHash,
  })

  if (!session) {
    throw new Error("Session not found");
  }

  const user = {
    id: decoded.id,
    email: decoded.email,
  };

  const accessToken = generateAccessToken(user);
  const newRefreshToken = generateRefreshToken(user);

  const newRefreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");

  session.refreshTokenHash = newRefreshTokenHash;
  await session.save();

  const tokens = {
    accessToken,
    newRefreshToken,
  }

  console.log("RAW TOKEN:", refreshToken);
  console.log("DECODED:", decoded);

  return tokens;
}

// logout
export const logoutService = async (refreshToken) => {

  if (!refreshToken) {
    throw new Error("Token missing");
  }

  const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);

  const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  const session = await Session.findOne({
    userId: decoded.id,
    refreshTokenHash: refreshTokenHash,
  })

  if (!session) {
    throw new Error("Session not found");
  }

  session.revoked = true;
  await session.save();
}

// logout All Service 
export const logoutAllService = async (refreshToken) => {

  if (!refreshToken) {
    throw new Error("Token missing");
  }

  const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);

  await Session.updateMany({
    userId: decoded.id,
    revoked: false,
  }, {
    revoked: true,
  })
}

// Forgot Password Service
export const forgotPasswordService = async (email) => {

  const userExist = await Auth.findOne({ email });

  if (!userExist) {
    throw new Error("User not found");
  }

  const otp = generateOtp();
  const html = generateOtpHtml(otp);

  const otpHashed = crypto.createHash("sha256").update(otp.toString()).digest("hex");

  await EmailOtp.create({
    userId: userExist._id,
    email: userExist.email,
    otpHash: otpHashed,
  })

  await sendMail(userExist.email, "Forgot Password", `Your OTP code is ${otp}`, html);
}

// Reset Password Service
export const resetPasswordService = async (otp, password, confirmPassword) => {

  if (password !== confirmPassword) {
    throw new Error("Password and confirm password do not match");
  }

  const otpHashed = crypto.createHash("sha256").update(otp.toString()).digest("hex");

  const otpDoc = await EmailOtp.findOne({
    otpHash: otpHashed,
  })

  if (!otpDoc) {
    throw new Error("Invalid OTP");
  }

  const user = await Auth.findById(otpDoc.userId);

  if (!user) {
    throw new Error("User not found");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  user.password = hashedPassword;
  await user.save();

  await EmailOtp.deleteMany({
    userId: user._id,
  })
}

// Google login Service
export const googleLoginService = async (credential, ip, header) => {

  if (!credential) {
    throw new Error("Token missing");
  }

  const token = await googleClient.verifyIdToken({
    idToken: credential,
    audience: config.GOOGLE_CLIENT_ID,
  });

  const userInfo = token.getPayload();

  const { name, email, sub, picture } = userInfo;

  let user = await Auth.findOne({ email });

  if (!user) {
    user = await Auth.create({
      displayName: name,
      email: email,
      googleId: sub,
      profilePic: picture
    })
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  await Session.create({
    userId: user._id,
    refreshTokenHash: refreshTokenHash,
    ip: ip,
    userAgent: header,
  })

  const tokens = {
    accessToken,
    refreshToken,
  }

  return tokens;
}