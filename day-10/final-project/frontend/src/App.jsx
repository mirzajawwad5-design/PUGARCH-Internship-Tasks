import Analytics from "./Analytics";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Building2,
  ClipboardCheck,
  MessageSquareWarning,
  Users,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  ArrowUpRight,
  Plus,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Clock,
  Menu,
  X,
  Trash2,
  Pencil
} from "lucide-react";

import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const API_URL = `${API_BASE_URL}/api/facilities`;
const INSPECTION_URL = `${API_BASE_URL}/api/inspections`;
const COMPLAINT_URL = `${API_BASE_URL}/api/complaints`;
const STAFF_URL = `${API_BASE_URL}/api/staff`;

const formatFacilityId = (id) =>
  `FAC-${String(id).padStart(3, "0")}`;

const menu = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Facilities", icon: Building2 },
  { name: "Inspections", icon: ClipboardCheck },
  { name: "Complaints", icon: MessageSquareWarning },
  { name: "Staff", icon: Users },
  { name: "Analytics", icon: ChartNoAxesCombined }
];

const emptyFacilityForm = {
  name: "",
  location: "",
  score: "",
  status: "Good"
};

const emptyInspectionForm = {
  facilityId: "",
  title: "",
  inspector: "",
  date: "",
  status: "Pending",
  remarks: ""
};

const emptyComplaintForm = {
  facilityId: "",
  title: "",
  description: "",
  reportedBy: "",
  date: "",
  priority: "Medium",
  status: "Open"
};

const emptyStaffForm = {
  name: "",
  email: "",
  phone: "",
  department: "Maintenance",
  role: "Technician",
  status: "Active"
};

function App() {
  const [active, setActive] = useState("Overview");

  const [facilities, setFacilities] = useState([]);
  const [inspections, setInspections] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [staff, setStaff] = useState([]);

  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState("facility");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [facilityForm, setFacilityForm] = useState(emptyFacilityForm);
  const [inspectionForm, setInspectionForm] = useState(emptyInspectionForm);
  const [complaintForm, setComplaintForm] = useState(emptyComplaintForm);
  const [staffForm, setStaffForm] = useState(emptyStaffForm);

  // Load all data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [
          facilityResponse,
          inspectionResponse,
          complaintResponse,
          staffResponse
        ] = await Promise.all([
          fetch(API_URL),
          fetch(INSPECTION_URL),
          fetch(COMPLAINT_URL),
          fetch(STAFF_URL)
        ]);

        if (
          !facilityResponse.ok ||
          !inspectionResponse.ok ||
          !complaintResponse.ok ||
          !staffResponse.ok
        ) {
          throw new Error("Unable to load dashboard data.");
        }

        const [
          facilityData,
          inspectionData,
          complaintData,
          staffData
        ] = await Promise.all([
          facilityResponse.json(),
          inspectionResponse.json(),
          complaintResponse.json(),
          staffResponse.json()
        ]);

        setFacilities(facilityData);
        setInspections(inspectionData);
        setComplaints(complaintData);
        setStaff(staffData);
        setError("");
      } catch (err) {
        setError(
          "Backend connection failed. Please check the Node.js server and APIs."
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Search facilities
  const filteredFacilities = facilities.filter((f) =>
    `${f.name} ${f.location} ${f.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Search inspections
  const filteredInspections = inspections.filter((i) => {
    const facility = facilities.find(
      (f) => f.id === Number(i.facilityId)
    );

    return `${i.title} ${i.inspector} ${i.status} ${facility?.name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  // Search complaints
  const filteredComplaints = complaints.filter((c) => {
    const facility = facilities.find(
      (f) => f.id === Number(c.facilityId)
    );

    return `${c.title} ${c.reportedBy} ${c.priority} ${c.status} ${facility?.name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  // Search staff
  const filteredStaff = staff.filter((item) =>
    `${item.name} ${item.email} ${item.phone} ${item.department} ${item.role} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Open Add Facility
  const openAddFacility = () => {
    setFormType("facility");
    setEditingId(null);
    setFacilityForm(emptyFacilityForm);
    setError("");
    setShowForm(true);
  };

  // Edit Facility
  const editFacility = (facility) => {
    setFormType("facility");
    setEditingId(facility.id);

    setFacilityForm({
      name: facility.name,
      location: facility.location,
      score: String(facility.score),
      status: facility.status
    });

    setError("");
    setShowForm(true);
  };

  // Open Add Inspection
  const openAddInspection = () => {
    setFormType("inspection");
    setEditingId(null);

    setInspectionForm({
      ...emptyInspectionForm,
      facilityId: facilities.length ? String(facilities[0].id) : ""
    });

    setError("");
    setShowForm(true);
  };

  // Edit Inspection
  const editInspection = (inspection) => {
    setFormType("inspection");
    setEditingId(inspection.id);

    setInspectionForm({
      facilityId: String(inspection.facilityId),
      title: inspection.title,
      inspector: inspection.inspector,
      date: inspection.date,
      status: inspection.status,
      remarks: inspection.remarks || ""
    });

    setError("");
    setShowForm(true);
  };

  // Open Add Complaint
  const openAddComplaint = () => {
    setFormType("complaint");
    setEditingId(null);

    setComplaintForm({
      ...emptyComplaintForm,
      facilityId: facilities.length ? String(facilities[0].id) : ""
    });

    setError("");
    setShowForm(true);
  };

  // Edit Complaint
  const editComplaint = (complaint) => {
    setFormType("complaint");
    setEditingId(complaint.id);

    setComplaintForm({
      facilityId: String(complaint.facilityId),
      title: complaint.title,
      description: complaint.description || "",
      reportedBy: complaint.reportedBy,
      date: complaint.date,
      priority: complaint.priority,
      status: complaint.status
    });

    setError("");
    setShowForm(true);
  };

  // Open Add Staff
  const openAddStaff = () => {
    setFormType("staff");
    setEditingId(null);
    setStaffForm(emptyStaffForm);
    setError("");
    setShowForm(true);
  };

  // Edit Staff
  const editStaff = (item) => {
    setFormType("staff");
    setEditingId(item.id);

    setStaffForm({
      name: item.name || "",
      email: item.email || "",
      phone: item.phone || "",
      department: item.department || "Maintenance",
      role: item.role || "Technician",
      status: item.status || "Active"
    });

    setError("");
    setShowForm(true);
  };

  // Close Modal
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFacilityForm(emptyFacilityForm);
    setInspectionForm(emptyInspectionForm);
    setComplaintForm(emptyComplaintForm);
    setStaffForm(emptyStaffForm);
  };

  // Save Facility
  const saveFacility = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const facilityData = {
      name: facilityForm.name.trim(),
      location: facilityForm.location.trim(),
      score: Number(facilityForm.score),
      status: facilityForm.status
    };

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(facilityData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save facility");
      }

      const savedFacility = data.facility || data;

      if (isEditing) {
        setFacilities((previous) =>
          previous.map((f) =>
            f.id === editingId ? savedFacility : f
          )
        );
      } else {
        setFacilities((previous) => [...previous, savedFacility]);
      }

      closeForm();
      setActive("Facilities");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Save Inspection
  const saveInspection = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const inspectionData = {
      ...inspectionForm,
      facilityId: Number(inspectionForm.facilityId),
      title: inspectionForm.title.trim(),
      inspector: inspectionForm.inspector.trim(),
      remarks: inspectionForm.remarks.trim()
    };

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing
          ? `${INSPECTION_URL}/${editingId}`
          : INSPECTION_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(inspectionData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save inspection");
      }

      const savedInspection = data.inspection || data;

      if (isEditing) {
        setInspections((previous) =>
          previous.map((item) =>
            item.id === editingId ? savedInspection : item
          )
        );
      } else {
        setInspections((previous) => [...previous, savedInspection]);
      }

      closeForm();
      setActive("Inspections");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Save Complaint
  const saveComplaint = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const complaintData = {
      ...complaintForm,
      facilityId: Number(complaintForm.facilityId),
      title: complaintForm.title.trim(),
      description: complaintForm.description.trim(),
      reportedBy: complaintForm.reportedBy.trim()
    };

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing
          ? `${COMPLAINT_URL}/${editingId}`
          : COMPLAINT_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(complaintData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save complaint");
      }

      const savedComplaint = data.complaint || data;

      if (isEditing) {
        setComplaints((previous) =>
          previous.map((item) =>
            item.id === editingId ? savedComplaint : item
          )
        );
      } else {
        setComplaints((previous) => [...previous, savedComplaint]);
      }

      closeForm();
      setActive("Complaints");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Save Staff
  const saveStaff = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const staffData = {
      name: staffForm.name.trim(),
      email: staffForm.email.trim(),
      phone: staffForm.phone.trim(),
      department: staffForm.department,
      role: staffForm.role,
      status: staffForm.status
    };

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing ? `${STAFF_URL}/${editingId}` : STAFF_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(staffData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save staff");
      }

      const savedStaff = data.staff || data;

      if (isEditing) {
        setStaff((previous) =>
          previous.map((item) =>
            item.id === editingId ? savedStaff : item
          )
        );
      } else {
        setStaff((previous) => [...previous, savedStaff]);
      }

      closeForm();
      setActive("Staff");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete Facility
  const deleteFacility = async (id) => {
    if (!window.confirm("Delete this facility?")) return;

    setError("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setFacilities((previous) =>
        previous.filter((f) => f.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete Inspection
  const deleteInspection = async (id) => {
    if (!window.confirm("Delete this inspection?")) return;

    setError("");

    try {
      const response = await fetch(`${INSPECTION_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setInspections((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete Complaint
  const deleteComplaint = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;

    setError("");

    try {
      const response = await fetch(`${COMPLAINT_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setComplaints((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete Staff
  const deleteStaff = async (id) => {
    if (!window.confirm("Delete this staff member?")) return;

    setError("");

    try {
      const response = await fetch(`${STAFF_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setStaff((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Get Facility Name
  const getFacilityName = (id) => {
    const facility = facilities.find(
      (f) => f.id === Number(id)
    );

    return facility ? facility.name : "Unknown Facility";
  };

  const openComplaints = complaints.filter(
    (c) => c.status === "Open"
  ).length;

  const activeStaff = staff.filter(
    (item) => item.status === "Active"
  ).length;

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenu ? "show" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Building2 size={23} />
          </div>

          <div>
            <strong>FacilityFlow</strong>
            <small>Management Portal</small>
          </div>

          <button
            className="close-menu"
            onClick={() => setMobileMenu(false)}
          >
            <X />
          </button>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          {menu.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? "active" : ""}`}
              onClick={() => {
                setActive(item.name);
                setSearch("");
                setMobileMenu(false);
              }}
            >
              <item.icon size={19} />
              {item.name}

              {item.name === "Complaints" && (
                <span className="nav-count">{openComplaints}</span>
              )}

              {item.name === "Staff" && (
                <span className="nav-count">{staff.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={`nav-item ${active === "Settings" ? "active" : ""}`}
            onClick={() => {
              setActive("Settings");
              setSearch("");
            }}
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      {mobileMenu && (
        <div
          className="overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Main */}
      <main className="main">

        {/* Topbar */}
        <header className="topbar">

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(true)}
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            Pages / <strong>{active}</strong>
          </div>

          <div className="top-actions">

            <label className="search-box">
              <Search size={17} />
              <input
                placeholder={`Search ${active.toLowerCase()}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <button className="icon-btn">
              <Bell size={19} />
              <i />
            </button>

            <div className="top-avatar">A</div>
          </div>
        </header>

        {/* Content */}
        <section className="content">

          {/* Welcome */}
          <div className="welcome">

            <div>
              <p className="eyebrow">
                FACILITY MANAGEMENT SYSTEM
              </p>

              <h1>
                {active === "Overview" ? "Good evening, Admin!" : active}
              </h1>

              <p className="subheading">
                {active === "Inspections"
                  ? "Monitor and manage all facility inspections."
                  : active === "Complaints"
                    ? "Track and resolve facility complaints."
                    : active === "Staff"
                      ? "Manage staff members, departments and roles."
                      : "Here's what's happening with your facilities today."}
              </p>
            </div>

            {active === "Inspections" ? (
              <button
                className="primary-btn"
                onClick={openAddInspection}
                disabled={facilities.length === 0}
              >
                <Plus size={18} />
                Add Inspection
              </button>
            ) : active === "Complaints" ? (
              <button
                className="primary-btn"
                onClick={openAddComplaint}
                disabled={facilities.length === 0}
              >
                <Plus size={18} />
                Add Complaint
              </button>
            ) : active === "Staff" ? (
              <button
                className="primary-btn"
                onClick={openAddStaff}
              >
                <Plus size={18} />
                Add Staff
              </button>
            ) : active === "Overview" || active === "Facilities" ? (
              <button
                className="primary-btn"
                onClick={openAddFacility}
              >
                <Plus size={18} />
                Add Facility
              </button>
            ) : null}

          </div>

          {/* Error */}
          {error && (
            <p
              style={{
                color: "#dc2626",
                background: "#fee2e2",
                padding: "12px",
                borderRadius: "8px"
              }}
            >
              {error}
            </p>
          )}

          {/* Overview and Facilities */}
          {(active === "Overview" || active === "Facilities") && (
            <>

              <div className="stats">

                <Stat
                  icon={<Building2 />}
                  label="Total Facilities"
                  value={facilities.length}
                  change="Registered"
                  color="teal"
                />

                <Stat
                  icon={<ClipboardCheck />}
                  label="Inspections"
                  value={inspections.length}
                  change="Recorded"
                  color="blue"
                />

                <Stat
                  icon={<Clock />}
                  label="Pending Tasks"
                  value={inspections.filter(
                    (i) => i.status === "Pending"
                  ).length}
                  change="Inspections"
                  color="orange"
                />

                <Stat
                  icon={<MessageSquareWarning />}
                  label="Open Complaints"
                  value={openComplaints}
                  change="Reported"
                  color="purple"
                />

              </div>

              <div className="section-heading">

                <div>
                  <h2>Facility Directory</h2>
                  <p>
                    Monitor and manage all registered facilities.
                  </p>
                </div>

                <button
                  className="outline-btn"
                  onClick={() => setActive("Facilities")}
                >
                  View all
                  <ArrowUpRight size={16} />
                </button>

              </div>

              <div className="table-card">

                <div className="table-top">

                  <div>
                    <strong>All Facilities</strong>
                    <span>
                      {filteredFacilities.length} facilities found
                    </span>
                  </div>

                  <button
                    className="filter-btn"
                    onClick={() => setSearch("")}
                  >
                    All Status <span>⌄</span>
                  </button>

                </div>

                <div className="table-scroll">

                  <table>
                    <thead>
                      <tr>
                        <th>FACILITY NAME</th>
                        <th>LOCATION</th>
                        <th>HEALTH SCORE</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>

                      {loading && (
                        <tr>
                          <td colSpan="5" className="empty">
                            Loading facilities...
                          </td>
                        </tr>
                      )}

                      {!loading && filteredFacilities.map((f) => (
                        <tr key={f.id}>

                          <td>
                            <div className="facility-name">
                              <div className="facility-icon">
                                <Building2 size={18} />
                              </div>

                              <div>
                                <strong>{f.name}</strong>
                                <small>{formatFacilityId(f.id)}</small>
                              </div>
                            </div>
                          </td>

                          <td>
                            <span className="location">
                              <MapPin size={14} />
                              {f.location}
                            </span>
                          </td>

                          <td>
                            <div className="score">
                              <div className="progress">
                                <span style={{ width: `${f.score}%` }} />
                              </div>
                              {f.score}%
                            </div>
                          </td>

                          <td>
                            <span className={`status ${f.status.toLowerCase()}`}>
                              {f.status}
                            </span>
                          </td>

                          <td>
                            <button
                              className="view-btn"
                              onClick={() =>
                                alert(
                                  `${f.name}\nLocation: ${f.location}\nScore: ${f.score}%\nStatus: ${f.status}`
                                )
                              }
                            >
                              View <ArrowUpRight size={14} />
                            </button>

                            <button
                              className="view-btn"
                              onClick={() => editFacility(f)}
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteFacility(f.id)}
                              title="Delete facility"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>

                        </tr>
                      ))}

                      {!loading && filteredFacilities.length === 0 && (
                        <tr>
                          <td colSpan="5" className="empty">
                            No facilities found.
                          </td>
                        </tr>
                      )}

                    </tbody>
                  </table>

                </div>
              </div>

              <div className="bottom-grid">

                <div className="small-card">

                  <div className="card-heading">
                    <h3>Inspection Overview</h3>
                    <CalendarDays size={19} />
                  </div>

                  <div className="inspection-number">
                    {inspections.length
                      ? Math.round(
                          inspections.filter(
                            (i) => i.status === "Completed"
                          ).length / inspections.length * 100
                        )
                      : 0}%
                    <span>completion rate</span>
                  </div>

                  <div className="large-progress">
                    <span
                      style={{
                        width: `${
                          inspections.length
                            ? inspections.filter(
                                (i) => i.status === "Completed"
                              ).length / inspections.length * 100
                            : 0
                        }%`
                      }}
                    />
                  </div>

                  <p>
                    {inspections.filter(
                      (i) => i.status === "Completed"
                    ).length} completed out of {inspections.length} inspections.
                  </p>

                </div>

                <div className="small-card">

                  <div className="card-heading">
                    <h3>Quick Summary</h3>
                    <ChartNoAxesCombined size={19} />
                  </div>

                  <div className="summary-row">
                    <span>
                      <CheckCircle2 />
                      Good facilities
                    </span>
                    <strong>
                      {facilities.filter(
                        (f) => f.status === "Good"
                      ).length}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>
                      <Clock />
                      Pending inspections
                    </span>
                    <strong>
                      {inspections.filter(
                        (i) => i.status === "Pending"
                      ).length}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>
                      <MessageSquareWarning />
                      Need attention
                    </span>
                    <strong>
                      {facilities.filter(
                        (f) => f.status === "Issue"
                      ).length}
                    </strong>
                  </div>

                </div>

              </div>

            </>
          )}

          {/* Inspections Page */}
          {active === "Inspections" && (
            <>

              <div className="stats">

                <Stat
                  icon={<ClipboardCheck />}
                  label="Total Inspections"
                  value={inspections.length}
                  change="Recorded"
                  color="teal"
                />

                <Stat
                  icon={<CheckCircle2 />}
                  label="Completed"
                  value={inspections.filter(
                    (i) => i.status === "Completed"
                  ).length}
                  change="Finished"
                  color="blue"
                />

                <Stat
                  icon={<Clock />}
                  label="Pending"
                  value={inspections.filter(
                    (i) => i.status === "Pending"
                  ).length}
                  change="Waiting"
                  color="orange"
                />

                <Stat
                  icon={<ClipboardCheck />}
                  label="In Progress"
                  value={inspections.filter(
                    (i) => i.status === "In Progress"
                  ).length}
                  change="Ongoing"
                  color="purple"
                />

              </div>

              <div className="section-heading">
                <div>
                  <h2>Inspection Records</h2>
                  <p>
                    Track inspection activities across all facilities.
                  </p>
                </div>
              </div>

              <div className="table-card">

                <div className="table-top">
                  <div>
                    <strong>All Inspections</strong>
                    <span>
                      {filteredInspections.length} records found
                    </span>
                  </div>

                  <button
                    className="filter-btn"
                    onClick={() => setSearch("")}
                  >
                    Clear Search
                  </button>
                </div>

                <div className="table-scroll">

                  <table>
                    <thead>
                      <tr>
                        <th>INSPECTION</th>
                        <th>FACILITY</th>
                        <th>INSPECTOR</th>
                        <th>DATE</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>

                      {loading && (
                        <tr>
                          <td colSpan="6" className="empty">
                            Loading inspections...
                          </td>
                        </tr>
                      )}

                      {!loading && filteredInspections.map((item) => (
                        <tr key={item.id}>

                          <td>
                            <div className="facility-name">
                              <div className="facility-icon">
                                <ClipboardCheck size={18} />
                              </div>

                              <div>
                                <strong>{item.title}</strong>
                                <small>INS-{item.id}</small>
                              </div>
                            </div>
                          </td>

                          <td>{getFacilityName(item.facilityId)}</td>
                          <td>{item.inspector}</td>
                          <td>{item.date}</td>

                          <td>
                            <span
                              className={`status ${
                                item.status === "In Progress"
                                  ? "pending"
                                  : item.status.toLowerCase()
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>

                          <td>
                            <button
                              className="view-btn"
                              onClick={() =>
                                alert(
                                  `${item.title}\nFacility: ${getFacilityName(item.facilityId)}\nInspector: ${item.inspector}\nDate: ${item.date}\nStatus: ${item.status}\nRemarks: ${item.remarks || "None"}`
                                )
                              }
                            >
                              View
                            </button>

                            <button
                              className="view-btn"
                              onClick={() => editInspection(item)}
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteInspection(item.id)}
                              title="Delete inspection"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>

                        </tr>
                      ))}

                      {!loading && filteredInspections.length === 0 && (
                        <tr>
                          <td colSpan="6" className="empty">
                            No inspections found.
                          </td>
                        </tr>
                      )}

                    </tbody>
                  </table>

                </div>
              </div>

            </>
          )}

          {/* Complaints Page */}
          {active === "Complaints" && (
            <>

              <div className="stats">

                <Stat
                  icon={<MessageSquareWarning />}
                  label="Total Complaints"
                  value={complaints.length}
                  change="Reported"
                  color="teal"
                />

                <Stat
                  icon={<Clock />}
                  label="Open"
                  value={complaints.filter(
                    (c) => c.status === "Open"
                  ).length}
                  change="Need action"
                  color="orange"
                />

                <Stat
                  icon={<ClipboardCheck />}
                  label="In Progress"
                  value={complaints.filter(
                    (c) => c.status === "In Progress"
                  ).length}
                  change="Being handled"
                  color="blue"
                />

                <Stat
                  icon={<CheckCircle2 />}
                  label="Resolved"
                  value={complaints.filter(
                    (c) => c.status === "Resolved"
                  ).length}
                  change="Completed"
                  color="purple"
                />

              </div>

              <div className="section-heading">
                <div>
                  <h2>Complaint Records</h2>
                  <p>
                    Monitor reported issues and their resolution status.
                  </p>
                </div>
              </div>

              <div className="table-card">

                <div className="table-top">
                  <div>
                    <strong>All Complaints</strong>
                    <span>
                      {filteredComplaints.length} complaints found
                    </span>
                  </div>

                  <button
                    className="filter-btn"
                    onClick={() => setSearch("")}
                  >
                    Clear Search
                  </button>
                </div>

                <div className="table-scroll">

                  <table>
                    <thead>
                      <tr>
                        <th>COMPLAINT</th>
                        <th>FACILITY</th>
                        <th>REPORTED BY</th>
                        <th>DATE</th>
                        <th>PRIORITY</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>

                      {loading && (
                        <tr>
                          <td colSpan="7" className="empty">
                            Loading complaints...
                          </td>
                        </tr>
                      )}

                      {!loading && filteredComplaints.map((item) => (
                        <tr key={item.id}>

                          <td>
                            <div className="facility-name">
                              <div className="facility-icon">
                                <MessageSquareWarning size={18} />
                              </div>

                              <div>
                                <strong>{item.title}</strong>
                                <small>COM-{item.id}</small>
                              </div>
                            </div>
                          </td>

                          <td>{getFacilityName(item.facilityId)}</td>
                          <td>{item.reportedBy}</td>
                          <td>{item.date}</td>

                          <td>
                            <span
                              className={`status ${
                                item.priority.toLowerCase()
                              }`}
                            >
                              {item.priority}
                            </span>
                          </td>

                          <td>
                            <span
                              className={`status ${
                                item.status === "In Progress"
                                  ? "pending"
                                  : item.status.toLowerCase()
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>

                          <td>
                            <button
                              className="view-btn"
                              onClick={() =>
                                alert(
                                  `${item.title}\nFacility: ${getFacilityName(item.facilityId)}\nReported By: ${item.reportedBy}\nDate: ${item.date}\nPriority: ${item.priority}\nStatus: ${item.status}\nDescription: ${item.description || "None"}`
                                )
                              }
                            >
                              View
                            </button>

                            <button
                              className="view-btn"
                              onClick={() => editComplaint(item)}
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteComplaint(item.id)}
                              title="Delete complaint"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>

                        </tr>
                      ))}

                      {!loading && filteredComplaints.length === 0 && (
                        <tr>
                          <td colSpan="7" className="empty">
                            No complaints found.
                          </td>
                        </tr>
                      )}

                    </tbody>
                  </table>

                </div>
              </div>

            </>
          )}

          {/* Staff Page */}
          {active === "Staff" && (
            <>

              <div className="stats">

                <Stat
                  icon={<Users />}
                  label="Total Staff"
                  value={staff.length}
                  change="Registered"
                  color="teal"
                />

                <Stat
                  icon={<CheckCircle2 />}
                  label="Active Staff"
                  value={activeStaff}
                  change="Working"
                  color="blue"
                />

                <Stat
                  icon={<Clock />}
                  label="Inactive Staff"
                  value={staff.length - activeStaff}
                  change="Not active"
                  color="orange"
                />

                <Stat
                  icon={<Building2 />}
                  label="Departments"
                  value={new Set(staff.map((item) => item.department)).size}
                  change="Available"
                  color="purple"
                />

              </div>

              <div className="section-heading">
                <div>
                  <h2>Staff Directory</h2>
                  <p>
                    Manage staff details, roles and department assignments.
                  </p>
                </div>
              </div>

              <div className="table-card">

                <div className="table-top">
                  <div>
                    <strong>All Staff Members</strong>
                    <span>
                      {filteredStaff.length} staff members found
                    </span>
                  </div>

                  <button
                    className="filter-btn"
                    onClick={() => setSearch("")}
                  >
                    Clear Search
                  </button>
                </div>

                <div className="table-scroll">

                  <table>
                    <thead>
                      <tr>
                        <th>STAFF MEMBER</th>
                        <th>EMAIL</th>
                        <th>PHONE</th>
                        <th>DEPARTMENT</th>
                        <th>ROLE</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>

                      {loading && (
                        <tr>
                          <td colSpan="7" className="empty">
                            Loading staff...
                          </td>
                        </tr>
                      )}

                      {!loading && filteredStaff.map((item) => (
                        <tr key={item.id}>

                          <td>
                            <div className="facility-name">
                              <div className="facility-icon">
                                <Users size={18} />
                              </div>

                              <div>
                                <strong>{item.name}</strong>
                                <small>STF-{item.id}</small>
                              </div>
                            </div>
                          </td>

                          <td>{item.email}</td>
                          <td>{item.phone}</td>
                          <td>{item.department}</td>
                          <td>{item.role}</td>

                          <td>
                            <span
                              className={`status ${
                                item.status === "Active" ? "good" : "issue"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>

                          <td>
                            <button
                              className="view-btn"
                              onClick={() => editStaff(item)}
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteStaff(item.id)}
                              title="Delete staff"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>

                        </tr>
                      ))}

                      {!loading && filteredStaff.length === 0 && (
                        <tr>
                          <td colSpan="7" className="empty">
                            No staff members found.
                          </td>
                        </tr>
                      )}

                    </tbody>
                  </table>

                </div>
              </div>

            </>
          )}

         {/* Analytics Page */}
{active === "Analytics" && (
  <Analytics
    facilities={facilities}
    inspections={inspections}
    complaints={complaints}
    staff={staff}
  />
)}

{/* Other Pages */}
{![
  "Overview",
  "Facilities",
  "Inspections",
  "Complaints",
  "Staff",
  "Analytics"
].includes(active) && (
  <div className="table-card" style={{ padding: "35px" }}>
    <h2>{active} Module</h2>
    <p>
      This module will be developed in the next stage.
    </p>
  </div>
)}

          <footer>
            © 2026 FacilityFlow. All rights reserved.
          </footer>

        </section>
      </main>

      {/* Add / Edit Modal */}
      {showForm && (
        <div
          className="modal-overlay"
          onClick={closeForm}
        >

          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-heading">

              <div>
                <h2>
                  {formType === "facility"
                    ? editingId !== null
                      ? "Edit Facility"
                      : "Add New Facility"
                    : formType === "inspection"
                      ? editingId !== null
                        ? "Edit Inspection"
                        : "Add New Inspection"
                      : formType === "complaint"
                        ? editingId !== null
                          ? "Edit Complaint"
                          : "Add New Complaint"
                        : editingId !== null
                          ? "Edit Staff Member"
                          : "Add New Staff"}
                </h2>

                <p>Enter the details below.</p>
              </div>

              <button
                className="close-btn"
                onClick={closeForm}
              >
                <X />
              </button>

            </div>

            {/* Facility Form */}
            {formType === "facility" && (
              <form onSubmit={saveFacility}>

                <label>
                  Facility Name
                  <input
                    required
                    maxLength="60"
                    placeholder="Enter facility name"
                    value={facilityForm.name}
                    onChange={(e) =>
                      setFacilityForm({
                        ...facilityForm,
                        name: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Location
                  <input
                    required
                    maxLength="60"
                    placeholder="Enter location"
                    value={facilityForm.location}
                    onChange={(e) =>
                      setFacilityForm({
                        ...facilityForm,
                        location: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Health Score (0–100)
                  <input
                    required
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Enter score"
                    value={facilityForm.score}
                    onChange={(e) =>
                      setFacilityForm({
                        ...facilityForm,
                        score: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Status
                  <select
                    value={facilityForm.status}
                    onChange={(e) =>
                      setFacilityForm({
                        ...facilityForm,
                        status: e.target.value
                      })
                    }
                  >
                    <option>Good</option>
                    <option>Pending</option>
                    <option>Issue</option>
                  </select>
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeForm}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Update Facility"
                        : "Save Facility"}
                  </button>
                </div>

              </form>
            )}

            {/* Inspection Form */}
            {formType === "inspection" && (
              <form onSubmit={saveInspection}>

                <label>
                  Select Facility
                  <select
                    required
                    value={inspectionForm.facilityId}
                    onChange={(e) =>
                      setInspectionForm({
                        ...inspectionForm,
                        facilityId: e.target.value
                      })
                    }
                  >
                    {facilities.map((facility) => (
                      <option key={facility.id} value={facility.id}>
                        {facility.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Inspection Title
                  <input
                    required
                    maxLength="100"
                    placeholder="Enter inspection title"
                    value={inspectionForm.title}
                    onChange={(e) =>
                      setInspectionForm({
                        ...inspectionForm,
                        title: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Inspector Name
                  <input
                    required
                    maxLength="60"
                    placeholder="Enter inspector name"
                    value={inspectionForm.inspector}
                    onChange={(e) =>
                      setInspectionForm({
                        ...inspectionForm,
                        inspector: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Inspection Date
                  <input
                    required
                    type="date"
                    value={inspectionForm.date}
                    onChange={(e) =>
                      setInspectionForm({
                        ...inspectionForm,
                        date: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Status
                  <select
                    value={inspectionForm.status}
                    onChange={(e) =>
                      setInspectionForm({
                        ...inspectionForm,
                        status: e.target.value
                      })
                    }
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </label>

                <label>
                  Remarks
                  <textarea
                    rows="3"
                    maxLength="300"
                    placeholder="Enter inspection remarks"
                    value={inspectionForm.remarks}
                    onChange={(e) =>
                      setInspectionForm({
                        ...inspectionForm,
                        remarks: e.target.value
                      })
                    }
                  />
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeForm}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={saving || facilities.length === 0}
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Update Inspection"
                        : "Save Inspection"}
                  </button>
                </div>

              </form>
            )}

            {/* Complaint Form */}
            {formType === "complaint" && (
              <form onSubmit={saveComplaint}>

                <label>
                  Select Facility
                  <select
                    required
                    value={complaintForm.facilityId}
                    onChange={(e) =>
                      setComplaintForm({
                        ...complaintForm,
                        facilityId: e.target.value
                      })
                    }
                  >
                    {facilities.map((facility) => (
                      <option key={facility.id} value={facility.id}>
                        {facility.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Complaint Title
                  <input
                    required
                    maxLength="100"
                    placeholder="Enter complaint title"
                    value={complaintForm.title}
                    onChange={(e) =>
                      setComplaintForm({
                        ...complaintForm,
                        title: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Description
                  <textarea
                    rows="3"
                    maxLength="300"
                    placeholder="Describe the complaint"
                    value={complaintForm.description}
                    onChange={(e) =>
                      setComplaintForm({
                        ...complaintForm,
                        description: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Reported By
                  <input
                    required
                    maxLength="60"
                    placeholder="Enter reporter name"
                    value={complaintForm.reportedBy}
                    onChange={(e) =>
                      setComplaintForm({
                        ...complaintForm,
                        reportedBy: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Complaint Date
                  <input
                    required
                    type="date"
                    value={complaintForm.date}
                    onChange={(e) =>
                      setComplaintForm({
                        ...complaintForm,
                        date: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Priority
                  <select
                    value={complaintForm.priority}
                    onChange={(e) =>
                      setComplaintForm({
                        ...complaintForm,
                        priority: e.target.value
                      })
                    }
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </label>

                <label>
                  Status
                  <select
                    value={complaintForm.status}
                    onChange={(e) =>
                      setComplaintForm({
                        ...complaintForm,
                        status: e.target.value
                      })
                    }
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeForm}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={saving || facilities.length === 0}
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Update Complaint"
                        : "Save Complaint"}
                  </button>
                </div>

              </form>
            )}

            {/* Staff Form */}
            {formType === "staff" && (
              <form onSubmit={saveStaff}>

                <label>
                  Full Name
                  <input
                    required
                    maxLength="60"
                    placeholder="Enter staff name"
                    value={staffForm.name}
                    onChange={(e) =>
                      setStaffForm({
                        ...staffForm,
                        name: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Email Address
                  <input
                    required
                    type="email"
                    maxLength="100"
                    placeholder="Enter email address"
                    value={staffForm.email}
                    onChange={(e) =>
                      setStaffForm({
                        ...staffForm,
                        email: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    required
                    type="tel"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    placeholder="Enter 10 digit phone number"
                    value={staffForm.phone}
                    onChange={(e) =>
                      setStaffForm({
                        ...staffForm,
                        phone: e.target.value
                      })
                    }
                  />
                </label>

                <label>
                  Department
                  <select
                    required
                    value={staffForm.department}
                    onChange={(e) =>
                      setStaffForm({
                        ...staffForm,
                        department: e.target.value
                      })
                    }
                  >
                    <option>Maintenance</option>
                    <option>Administration</option>
                    <option>Inspection</option>
                    <option>Security</option>
                    <option>Cleaning</option>
                    <option>Management</option>
                  </select>
                </label>

                <label>
                  Role
                  <select
                    required
                    value={staffForm.role}
                    onChange={(e) =>
                      setStaffForm({
                        ...staffForm,
                        role: e.target.value
                      })
                    }
                  >
                    <option>Technician</option>
                    <option>Manager</option>
                    <option>Inspector</option>
                    <option>Administrator</option>
                    <option>Security Officer</option>
                    <option>Cleaning Staff</option>
                  </select>
                </label>

                <label>
                  Status
                  <select
                    value={staffForm.status}
                    onChange={(e) =>
                      setStaffForm({
                        ...staffForm,
                        status: e.target.value
                      })
                    }
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeForm}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Update Staff"
                        : "Save Staff"}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

// Statistics Card
function Stat({ icon, label, value, change, color }) {
  return (
    <div className="stat-card">

      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <p>{label}</p>

      <div className="stat-bottom">
        <strong>{value}</strong>

        <span>
          {change}
          <ArrowUpRight size={13} />
        </span>
      </div>

    </div>
  );
}

export default App;