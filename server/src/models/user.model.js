import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "User name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  },
  role: {
    type: String,
    enum: ["admin", "viewer", "editor"],
    required: [true, "Role is required"],
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    required: [true, "Status is required"],
  }
})

const User = mongoose.model("User", userSchema);
export default User;