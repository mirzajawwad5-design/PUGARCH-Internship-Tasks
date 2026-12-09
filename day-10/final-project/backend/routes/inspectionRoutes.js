
const express = require("express");
const router = express.Router();

const {
  getAllInspections,
  addInspection,
  updateInspection,
  deleteInspection
} = require("../controllers/inspectionController");

router.get("/", getAllInspections);
router.post("/", addInspection);
router.put("/:id", updateInspection);
router.delete("/:id", deleteInspection);

module.exports = router;
