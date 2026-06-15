import mongoose from "mongoose";
import Auth from "../models/auth.model.js";

const sessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Auth",
    required: [true, "User id is required"],
  },
  refreshTokenHash: {
    type: String,
    required: [true, "Refresh token hash is required"],
  },
  ip: {
    type: String,
    required: [true, "IP is required",]
  },
  userAgent: {
    type: String,
    required: [true, "User agent is required"],
  },
  revoked: {
    type: Boolean,
    default: false,
  },
})

const Session = mongoose.model("Session", sessionSchema);
export default Session;