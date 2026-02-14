import express from "express";
import Ad from "../models/Ad.js";

const router = express.Router();

// Get all ads
router.get("/", async (req, res) => {
  try {
    const ads = await Ad.find();
    res.json(ads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new ad
router.post("/", async (req, res) => {
  const { image, link, title } = req.body;
  try {
    const ad = new Ad({ image, link, title });
    await ad.save();
    res.status(201).json(ad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
