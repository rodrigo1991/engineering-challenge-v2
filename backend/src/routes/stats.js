const express = require("express");
const { readData } = require("../utils/data");
const { getStats } = require("../utils/stats");
const router = express.Router();

let cacheStats = null;

// GET /api/stats
router.get("/", async (req, res, next) => {
  try {
    const items = await readData();
    stats = getStats(items);

    res.json(stats);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
