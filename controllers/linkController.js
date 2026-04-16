import { Link } from "../models/linkModel.js";
import { Profile } from "../models/profileModel.js";

// Helper: get the caller's profile
const getUserProfile = async (userId) => Profile.findOne({ userId });

// POST /api/links — Create a link
export const createLink = async (req, res) => {
  try {
    const profile = await getUserProfile(req.user._id);
    if (!profile) return res.status(404).json({ message: "Profile not found. Create a profile first." });

    const { title, url } = req.body;
    if (!title || !url) return res.status(400).json({ message: "title and url are required" });

    const link = await Link.create({ profileId: profile._id, title, url });
    return res.status(201).json({ message: "Link created", link });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/links — All links for the authenticated user
export const getMyLinks = async (req, res) => {
  try {
    const profile = await getUserProfile(req.user._id);
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    const links = await Link.find({ profileId: profile._id }).sort({ createdAt: 1 });
    return res.status(200).json({ links });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/links/:profileId — All links for owner (legacy)
export const getLinks = async (req, res) => {
  try {
    const profile = await getUserProfile(req.user._id);
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    // Ensure the requested profileId belongs to the logged-in user
    if (profile._id.toString() !== req.params.profileId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const links = await Link.find({ profileId: profile._id }).sort({ createdAt: 1 });
    return res.status(200).json({ links });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PUT /api/links/:id — Full update
export const updateLink = async (req, res) => {
  try {
    const link = await Link.findById(req.params.id);
    if (!link) return res.status(404).json({ message: "Link not found" });

    const profile = await getUserProfile(req.user._id);
    if (!profile || link.profileId.toString() !== profile._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    const { title, url, isActive } = req.body;
    if (!title || !url) return res.status(400).json({ message: "title and url are required" });

    link.title = title;
    link.url = url;
    if (isActive !== undefined) link.isActive = isActive;
    await link.save();

    return res.status(200).json({ message: "Link updated", link });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PATCH /api/links/:id/toggle — Toggle isActive
export const toggleLink = async (req, res) => {
  try {
    const link = await Link.findById(req.params.id);
    if (!link) return res.status(404).json({ message: "Link not found" });

    const profile = await getUserProfile(req.user._id);
    if (!profile || link.profileId.toString() !== profile._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    link.isActive = !link.isActive;
    await link.save();

    return res.status(200).json({ message: `Link ${link.isActive ? "activated" : "deactivated"}`, link });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/links/:id — Delete a link
export const deleteLink = async (req, res) => {
  try {
    const link = await Link.findById(req.params.id);
    if (!link) return res.status(404).json({ message: "Link not found" });

    const profile = await getUserProfile(req.user._id);
    if (!profile || link.profileId.toString() !== profile._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    await link.deleteOne();
    return res.status(200).json({ message: "Link deleted" });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PATCH /api/links/:id/click — Increment click count (public)
export const trackClick = async (req, res) => {
  try {
    const link = await Link.findByIdAndUpdate(
      req.params.id,
      { $inc: { clicks: 1 } },
      { new: true }
    );
    if (!link) return res.status(404).json({ message: "Link not found" });

    return res.status(200).json({ message: "Click tracked", clicks: link.clicks });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
