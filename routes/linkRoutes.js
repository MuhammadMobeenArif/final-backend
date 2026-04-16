import express from "express";
import {
  createLink,
  getMyLinks,
  getLinks,
  updateLink,
  toggleLink,
  deleteLink,
  trackClick,
} from "../controllers/linkController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createLink);
router.get("/", protect, getMyLinks);          // get all links for current user
router.get("/:profileId", protect, getLinks);  // legacy — by profileId
router.put("/:id", protect, updateLink);
router.patch("/:id/toggle", protect, toggleLink);
router.delete("/:id", protect, deleteLink);
router.patch("/:id/click", trackClick); // public analytics

export default router;
