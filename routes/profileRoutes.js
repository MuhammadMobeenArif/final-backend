import express from "express";
import { createProfile, updateProfile, getPublicProfile, getMyProfile } from "../controllers/profileController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createProfile);
router.patch("/", protect, updateProfile);
router.get("/me", protect, getMyProfile);      // authenticated — must be before /:username
router.get("/:username", getPublicProfile);    // public

export default router;
