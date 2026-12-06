
const express = require("express");
const controller = require("../controllers/employeeController");

const router = express.Router();

router.get("/", controller.getEmployees);
router.post("/", controller.createEmployee);
router.put("/:id", controller.updateEmployee);
router.delete("/:id", controller.removeEmployee);

module.exports = router;
