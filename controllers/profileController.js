import { Profile } from "../models/profileModel.js";
import { Link } from "../models/linkModel.js";

// GET /api/profile/me — Get current user's own profile
export const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    return res.status(200).json({ profile });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/profile — Create profile
export const createProfile = async (req, res) => {
  try {
    const existing = await Profile.findOne({ userId: req.user._id });
    if (existing) return res.status(409).json({ message: "Profile already exists" });

    const { username, fullName, bio, profileImage, theme } = req.body;

    const profile = await Profile.create({
      userId: req.user._id,
      username,
      fullName,
      bio,
      profileImage,
      theme,
    });

    return res.status(201).json({ message: "Profile created", profile });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Username already taken" });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PATCH /api/profile — Update profile
export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    const { fullName, bio, theme, profileImage } = req.body;
    if (fullName !== undefined) profile.fullName = fullName;
    if (bio !== undefined) profile.bio = bio;
    if (theme !== undefined) profile.theme = theme;
    if (profileImage !== undefined) profile.profileImage = profileImage;

    await profile.save();
    return res.status(200).json({ message: "Profile updated", profile });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/profile/:username — Public profile with active links
export const getPublicProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ username: req.params.username.toLowerCase() });
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    const links = await Link.find({ profileId: profile._id, isActive: true }).sort({ createdAt: 1 });

    return res.status(200).json({ profile, links });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
