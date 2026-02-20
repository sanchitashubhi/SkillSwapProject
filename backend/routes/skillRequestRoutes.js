const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const {
  sendRequest,
  getMyRequests,
  updateRequestStatus,
} = require("../controllers/skillRequestController");

router.post("/", protect, sendRequest);
router.get("/my", protect, getMyRequests);
router.put("/:id", protect, updateRequestStatus);

module.exports = router;
