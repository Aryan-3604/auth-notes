import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  otp: String,
  otpExpiry: Date,

  isVerified: {
    type: Boolean,
    default: false
  }
});

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);
