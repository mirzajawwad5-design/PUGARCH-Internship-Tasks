
const service = require("../services/employeeService");
const validateEmployee = require("../utils/validate");

function getEmployees(req, res) {
  res.json(service.getAllEmployees());
}

function createEmployee(req, res, next) {
  const error = validateEmployee(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const employee = service.addEmployee(req.body);
    res.status(201).json(employee);
  } catch (err) {
    next(err);
  }
}

function updateEmployee(req, res, next) {
  const error = validateEmployee(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const employee = service.updateEmployee(
      Number(req.params.id),
      req.body
    );

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(employee);
  } catch (err) {
    next(err);
  }
}

function removeEmployee(req, res) {
  const deleted = service.deleteEmployee(Number(req.params.id));

  if (!deleted) {
    return res.status(404).json({ error: "Employee not found" });
  }

  res.json({ message: "Employee deleted successfully" });
}

module.exports = {
  getEmployees,
  createEmployee,
  updateEmployee,
  removeEmployee
};
