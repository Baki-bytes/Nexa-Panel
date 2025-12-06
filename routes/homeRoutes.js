const express = require("express");
const router = express.Router();
const { query } = require("../config/database");

// GET / - Home page with user count
router.get("/", async (req, res, next) => {
  try {
    const q = `SELECT COUNT(*) as count FROM user`;
    const result = await query(q);
    const count = result[0].count;
    res.render("home.ejs", { count });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

