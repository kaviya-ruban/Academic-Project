const express = require("express");
const Ad = require("../models/Ad");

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

// Add new ad
router.post("/create-ad", async (req, res) => {
  const { image, link, title } = req.body;
  try {
    const ad = new Ad({ image, link, title });
    await ad.save();
    res.status(201).json(ad);
  } catch (error) {
    console.log(error)
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

