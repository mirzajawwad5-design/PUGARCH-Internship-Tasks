
function validateEmployee(data) {
  if (!data.name || !data.name.trim()) {
    return "Name is required";
  }

  if (!data.department) {
    return "Department is required";
  }

  if (!Number.isFinite(Number(data.salary)) || Number(data.salary) <= 0) {
    return "Valid salary is required";
  }

  return null;
}

module.exports = validateEmployee;
