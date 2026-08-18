const express = require("express");
const { readData, writeData } = require("../utils/data");
const { mean, invalidateStats } = require("../utils/stats");
const router = express.Router();

// GET /api/items
router.get("/", async (req, res, next) => {
  try {
    const data = await readData();

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      100,
    );

    const { q } = req.query;

    let results = data;

    if (q) {
      const query = q.toLowerCase();

      results = results.filter((item) =>
        item.name.toLowerCase().includes(query),
      );
    }

    const total = results.length;
    const start = (page - 1) * limit;
    const items = results.slice(start, start + limit);

    res.json({
      data: items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPreviousPage: page > 1,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/items/:id
router.get("/:id", async (req, res, next) => {
  try {
    const data = await readData();
    const item = data.find((i) => i.id === parseInt(req.params.id));
    if (!item) {
      const err = new Error("Item not found");
      err.status = 404;
      throw err;
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// POST /api/items
router.post("/", async (req, res, next) => {
  try {
    const item = req.body;
    if (!item || !item.name || !item.category || !item.price)
      return res.status(400).json({ error: "Invalid item" });
    const data = await readData();
    item.id = Date.now();
    data.push(item);
    writeData(data);
    invalidateStats();
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
