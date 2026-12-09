const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/staff.json");

const readStaff = () => {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

const saveStaff = (staff) => {
  fs.writeFileSync(filePath, JSON.stringify(staff, null, 2));
};

exports.getStaff = (req, res) => {
  res.json(readStaff());
};

exports.addStaff = (req, res) => {
  const staff = readStaff();

  const newStaff = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    department: req.body.department,
    role: req.body.role,
    status: req.body.status || "Active"
  };

  staff.push(newStaff);
  saveStaff(staff);

  res.status(201).json(newStaff);
};

exports.updateStaff = (req, res) => {
  const staff = readStaff();
  const id = Number(req.params.id);
  const index = staff.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Staff not found" });
  }

  staff[index] = {
    ...staff[index],
    ...req.body,
    id
  };

  saveStaff(staff);
  res.json(staff[index]);
};

exports.deleteStaff = (req, res) => {
  const staff = readStaff();
  const id = Number(req.params.id);
  const updatedStaff = staff.filter((item) => item.id !== id);

  if (updatedStaff.length === staff.length) {
    return res.status(404).json({ message: "Staff not found" });
  }

  saveStaff(updatedStaff);
  res.json({ message: "Staff deleted successfully" });
};