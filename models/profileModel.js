import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+$/, "Username must not contain spaces"],
    },
    fullName: { type: String, required: true, trim: true },
    bio: { type: String, default: "" },
    profileImage: { type: String, default: "" },
    theme: { type: String, enum: ["light", "dark"], default: "light" },
  },
  { timestamps: true }
);

export const Profile = mongoose.model("Profile", profileSchema);
