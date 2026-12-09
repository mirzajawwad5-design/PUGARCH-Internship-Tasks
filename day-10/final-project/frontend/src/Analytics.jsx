
import {
  Building2,
  ClipboardCheck,
  MessageSquareWarning,
  Users,
  MapPin,
  ChartNoAxesCombined
} from "lucide-react";

function Analytics({ facilities, inspections, complaints, staff }) {
  const count = (items, key, value) =>
    items.filter((item) => item[key] === value).length;

  const locations = [...new Set(facilities.map((f) => f.location))];

  const averageScore = facilities.length
    ? Math.round(
        facilities.reduce(
          (total, f) => total + Number(f.score || 0),
          0
        ) / facilities.length
      )
    : 0;

  const inspectionStatuses = [
    { name: "Completed", color: "#16a34a" },
    { name: "Pending", color: "#f59e0b" },
    { name: "In Progress", color: "#3b82f6" }
  ];

  const complaintStatuses = [
    { name: "Open", color: "#ef4444" },
    { name: "In Progress", color: "#3b82f6" },
    { name: "Resolved", color: "#16a34a" }
  ];

  const staffStatuses = [
    { name: "Active", color: "#16a34a" },
    { name: "Inactive", color: "#ef4444" }
  ];

  const StatusBar = ({ total, items, field }) => (
    <div style={{ marginTop: "20px" }}>
      {items.map((item) => {
        const value = count(total, field, item.name);
        const percentage = total.length
          ? (value / total.length) * 100
          : 0;

        return (
          <div key={item.name} style={{ marginBottom: "18px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "7px",
                fontSize: "14px"
              }}
            >
              <span>{item.name}</span>
              <strong>{value}</strong>
            </div>

            <div
              style={{
                height: "9px",
                background: "#e5e7eb",
                borderRadius: "10px",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  width: `${percentage}%`,
                  height: "100%",
                  background: item.color,
                  borderRadius: "10px"
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div>
      {/* Statistics */}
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
          label="Total Inspections"
          value={inspections.length}
          change="Recorded"
          color="blue"
        />

        <Stat
          icon={<MessageSquareWarning />}
          label="Total Complaints"
          value={complaints.length}
          change="Reported"
          color="orange"
        />

        <Stat
          icon={<Users />}
          label="Total Staff"
          value={staff.length}
          change="Registered"
          color="purple"
        />
      </div>

      {/* Analytics Heading */}
      <div className="section-heading">
        <div>
          <h2>Analytics Overview</h2>
          <p>Live summary of your facility management system.</p>
        </div>
      </div>

      {/* Status Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "22px"
        }}
      >
        <div className="small-card">
          <div className="card-heading">
            <h3>Inspection Status</h3>
            <ClipboardCheck size={20} />
          </div>

          <StatusBar
            total={inspections}
            field="status"
            items={inspectionStatuses}
          />
        </div>

        <div className="small-card">
          <div className="card-heading">
            <h3>Complaint Status</h3>
            <MessageSquareWarning size={20} />
          </div>

          <StatusBar
            total={complaints}
            field="status"
            items={complaintStatuses}
          />
        </div>

        <div className="small-card">
          <div className="card-heading">
            <h3>Staff Status</h3>
            <Users size={20} />
          </div>

          <StatusBar
            total={staff}
            field="status"
            items={staffStatuses}
          />
        </div>
      </div>

      {/* Location and Facility Performance */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px"
        }}
      >
        {/* Location-wise Facilities */}
        <div className="small-card">
          <div className="card-heading">
            <h3>Location-wise Facilities</h3>
            <MapPin size={20} />
          </div>

          {locations.length === 0 ? (
            <p>No facility data available.</p>
          ) : (
            locations.map((location) => (
              <div className="summary-row" key={location}>
                <span>{location}</span>
                <strong>
                  {count(facilities, "location", location)}
                </strong>
              </div>
            ))
          )}
        </div>

        {/* Facility Performance */}
        <div className="small-card">
          <div className="card-heading">
            <h3>Facility Performance</h3>
            <ChartNoAxesCombined size={20} />
          </div>

          <div
            style={{
              marginTop: "20px",
              marginBottom: "22px"
            }}
          >
            <div
              style={{
                fontSize: "36px",
                fontWeight: "700",
                color: "#0d9488"
              }}
            >
              {averageScore}%
            </div>

            <span
              style={{
                display: "block",
                fontSize: "13px",
                color: "#64748b"
              }}
            >
              Average Facility Score
            </span>
          </div>

          {facilities.map((facility) => (
            <div key={facility.id} style={{ marginTop: "16px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  marginBottom: "6px"
                }}
              >
                <span>{facility.name}</span>
                <strong>{facility.score}%</strong>
              </div>

              <div
                style={{
                  height: "8px",
                  background: "#e5e7eb",
                  borderRadius: "10px",
                  overflow: "hidden"
                }}
              >
                <div
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, Number(facility.score) || 0)
                    )}%`,
                    height: "100%",
                    background: "#0d9488",
                    borderRadius: "10px"
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value, change, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <p>{label}</p>
      <div className="stat-bottom">
        <strong>{value}</strong>
        <span>{change}</span>
      </div>
    </div>
  );
}

export default Analytics;
