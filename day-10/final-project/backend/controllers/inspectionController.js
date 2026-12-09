
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/inspections.json");

function getInspections() {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function saveInspections(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// GET all inspections
exports.getAllInspections = (req, res) => {
  res.json(getInspections());
};

// POST new inspection
exports.addInspection = (req, res) => {
  const {
    facilityId,
    title,
    inspector,
    date,
    status,
    remarks
  } = req.body;

  if (!facilityId || !title || !inspector || !date || !status) {
    return res.status(400).json({
      message: "Please fill all required fields."
    });
  }

  const inspections = getInspections();

  const newInspection = {
    id: Date.now(),
    facilityId: Number(facilityId),
    title,
    inspector,
    date,
    status,
    remarks: remarks || ""
  };

  inspections.push(newInspection);
  saveInspections(inspections);

  res.status(201).json({
    message: "Inspection added successfully",
    inspection: newInspection
  });
};

// PUT update inspection
exports.updateInspection = (req, res) => {
  const inspections = getInspections();
  const id = Number(req.params.id);

  const index = inspections.findIndex(
    (item) => item.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Inspection not found"
    });
  }

  inspections[index] = {
    ...inspections[index],
    ...req.body,
    id,
    facilityId: Number(
      req.body.facilityId ?? inspections[index].facilityId
    )
  };

  saveInspections(inspections);

  res.json({
    message: "Inspection updated successfully",
    inspection: inspections[index]
  });
};

// DELETE inspection
exports.deleteInspection = (req, res) => {
  const inspections = getInspections();
  const id = Number(req.params.id);

  const updated = inspections.filter(
    (item) => item.id !== id
  );

  if (updated.length === inspections.length) {
    return res.status(404).json({
      message: "Inspection not found"
    });
  }

  saveInspections(updated);

  res.json({
    message: "Inspection deleted successfully"
  });
};
