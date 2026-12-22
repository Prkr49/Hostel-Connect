const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  analyzeComplaintController,
} = require("../controllers/aiComplaintController");

const router = express.Router();

router.post(
  "/analyze-complaint",
  protect,
  analyzeComplaintController
);

module.exports = router;