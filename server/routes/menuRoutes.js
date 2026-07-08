const express = require("express");
const menu = require("../data/menu");

const router = express.Router();

// Return the pizza menu to the client
router.get("/", (req, res) => {
  res.status(200).json(menu);
});

module.exports = router;