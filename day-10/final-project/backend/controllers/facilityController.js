
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/facilities.json");

function getFacilities() {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function saveFacilities(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

exports.getAllFacilities = (req, res) => {
  res.json(getFacilities());
};

exports.addFacility = (req, res) => {
  const { name, location, score, status } = req.body;

  if (!name || !location || score === undefined || !status) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const facilities = getFacilities();

  const newFacility = {
    id: Date.now(),
    name,
    location,
    score: Number(score),
    status
  };

  facilities.push(newFacility);
  saveFacilities(facilities);

  res.status(201).json({
    message: "Facility added successfully",
    facility: newFacility
  });
};

exports.updateFacility = (req, res) => {
  const facilities = getFacilities();
  const id = Number(req.params.id);

  const index = facilities.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Facility not found" });
  }

  facilities[index] = {
    ...facilities[index],
    ...req.body,
    id
  };

  saveFacilities(facilities);

  res.json({
    message: "Facility updated successfully",
    facility: facilities[index]
  });
};

exports.deleteFacility = (req, res) => {
  const facilities = getFacilities();
  const id = Number(req.params.id);

  const updated = facilities.filter(item => item.id !== id);

  if (updated.length === facilities.length) {
    return res.status(404).json({ message: "Facility not found" });
  }

  saveFacilities(updated);

  res.json({ message: "Facility deleted successfully" });
};
