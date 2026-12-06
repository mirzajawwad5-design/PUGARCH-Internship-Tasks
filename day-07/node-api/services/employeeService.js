
const employees = require("../models/employeeModel");

function getAllEmployees() {
  return employees;
}

function addEmployee(data) {
  const employee = {
    id: Date.now(),
    name: data.name.trim(),
    department: data.department,
    salary: Number(data.salary)
  };

  employees.push(employee);
  return employee;
}

function updateEmployee(id, data) {
  const index = employees.findIndex((emp) => emp.id === id);

  if (index === -1) return null;

  employees[index] = {
    id,
    name: data.name.trim(),
    department: data.department,
    salary: Number(data.salary)
  };

  return employees[index];
}

function deleteEmployee(id) {
  const index = employees.findIndex((emp) => emp.id === id);

  if (index === -1) return false;

  employees.splice(index, 1);
  return true;
}

module.exports = {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
};
