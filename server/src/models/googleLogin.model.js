import mongoose from "mongoose";

const googleLoginSchema = new mongoose.Schema({
  googleId: {
    type: String,
    required: [true, "Google id is required"],
  },
  displayName: {
    type: String,
    required: [true, "Display name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  },
  profilePic: {
    type: String,
    required: [true, "Profile picture is required"],
  },
}, {
  timestamps: true,
})

const ConWithGoogle = mongoose.model("GoogleLogin", googleLoginSchema);
export default ConWithGoogle; 