import mongoose from "mongoose";

const linkSchema = new mongoose.Schema(
  {
    profileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },
    title: { type: String, required: true, trim: true },
    url: {
      type: String,
      required: true,
      trim: true,
      match: [/^https?:\/\/.+/, "URL must start with http:// or https://"],
    },
    clicks: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Link = mongoose.model("Link", linkSchema);
