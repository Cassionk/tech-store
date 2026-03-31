const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const { addToCart, getCart } = require("../controllers/cartController");

router.post("/", auth, addToCart);
router.get("/", auth, getCart);

module.exports = router;