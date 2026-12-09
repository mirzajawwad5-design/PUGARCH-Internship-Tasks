const express = require("express");
const router = express.Router();

const {
  getAllComplaints,
  addComplaint,
  updateComplaint,
  deleteComplaint
} = require("../controllers/complaintController");

router.get("/", getAllComplaints);
router.post("/", addComplaint);
router.put("/:id", updateComplaint);
router.delete("/:id", deleteComplaint);

module.exports = router;