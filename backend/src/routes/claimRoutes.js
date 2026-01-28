const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { claimDeal, getMyClaims } = require("../controllers/claimController");

const router = express.Router();

router.post("/:dealId", authMiddleware, claimDeal);
router.get("/my", authMiddleware, getMyClaims);

module.exports = router;
