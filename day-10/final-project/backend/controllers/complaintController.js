const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/complaints.json");

const readComplaints = () => {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
};

const saveComplaints = (complaints) => {
  fs.writeFileSync(filePath, JSON.stringify(complaints, null, 2));
};

// GET all complaints
const getAllComplaints = (req, res) => {
  try {
    res.json(readComplaints());
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch complaints" });
  }
};

// ADD complaint
const addComplaint = (req, res) => {
  try {
    const { facilityId, title, description, reportedBy, date, priority, status } = req.body;

    if (!facilityId || !title || !reportedBy || !date || !priority || !status) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const complaints = readComplaints();

    const newComplaint = {
      id: Date.now(),
      facilityId: Number(facilityId),
      title,
      description: description || "",
      reportedBy,
      date,
      priority,
      status
    };

    complaints.push(newComplaint);
    saveComplaints(complaints);

    res.status(201).json(newComplaint);
  } catch (error) {
    res.status(500).json({ message: "Unable to add complaint" });
  }
};

// UPDATE complaint
const updateComplaint = (req, res) => {
  try {
    const complaints = readComplaints();
    const id = Number(req.params.id);

    const index = complaints.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    complaints[index] = {
      ...complaints[index],
      ...req.body,
      id,
      facilityId: Number(req.body.facilityId ?? complaints[index].facilityId)
    };

    saveComplaints(complaints);
    res.json(complaints[index]);
  } catch (error) {
    res.status(500).json({ message: "Unable to update complaint" });
  }
};

// DELETE complaint
const deleteComplaint = (req, res) => {
  try {
    const complaints = readComplaints();
    const id = Number(req.params.id);

    const updatedComplaints = complaints.filter((item) => item.id !== id);

    if (updatedComplaints.length === complaints.length) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    saveComplaints(updatedComplaints);
    res.json({ message: "Complaint deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete complaint" });
  }
};

module.exports = {
  getAllComplaints,
  addComplaint,
  updateComplaint,
  deleteComplaint
};