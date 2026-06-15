import mongoose from "mongoose";
import Auth from "../models/auth.model.js";

const otpSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Auth",
    required: [true, "User id is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  },
  otpHash: {
    type: String,
    required: [true, "OTP hash is required"],
  },
})

const EmailOtp = mongoose.model("EmailOtp", otpSchema);
export default EmailOtp;