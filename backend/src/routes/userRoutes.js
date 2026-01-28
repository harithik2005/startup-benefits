const express = require("express");
const { verifyUser } = require("../controllers/userController");

const router = express.Router();

// Dev-only route (document this in README)
router.patch("/verify/:userId", verifyUser);

module.exports = router;
