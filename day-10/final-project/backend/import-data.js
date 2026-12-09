
const fs = require("fs");
const path = require("path");
const db = require("./db");

function readJson(file) {
  return JSON.parse(
    fs.readFileSync(path.join(__dirname, "data", file), "utf8")
  );
}

async function insertRows(connection, table, columns, rows, mapper) {
  for (const row of rows) {
    const values = mapper(row);
    const marks = columns.map(() => "?").join(", ");

    await connection.execute(
      `INSERT INTO ${table} (${columns.join(", ")})
       VALUES (${marks})`,
      values
    );
  }
}

async function importData() {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // Clear previous imported records, if this script is run again.
    await connection.query("DELETE FROM complaints");
    await connection.query("DELETE FROM inspections");
    await connection.query("DELETE FROM staff");
    await connection.query("DELETE FROM facilities");

    const facilities = readJson("facilities.json");
    const staff = readJson("staff.json");
    const inspections = readJson("inspections.json");
    const complaints = readJson("complaints.json");

    await insertRows(
      connection,
      "facilities",
      ["id", "name", "location", "score", "status"],
      facilities,
      r => [r.id, r.name, r.location, r.score, r.status]
    );

    await insertRows(
      connection,
      "staff",
      ["id", "name", "email", "phone", "department", "role", "status"],
      staff,
      r => [
        r.id, r.name, r.email, r.phone,
        r.department, r.role, r.status
      ]
    );

    await insertRows(
      connection,
      "inspections",
      [
        "id", "facility_id", "title", "inspector",
        "inspection_date", "status", "remarks"
      ],
      inspections,
      r => [
        r.id, r.facilityId, r.title, r.inspector,
        r.date, r.status, r.remarks
      ]
    );

    await insertRows(
      connection,
      "complaints",
      [
        "id", "facility_id", "title", "description",
        "reported_by", "complaint_date", "priority", "status"
      ],
      complaints,
      r => [
        r.id, r.facilityId, r.title, r.description,
        r.reportedBy, r.date, r.priority, r.status
      ]
    );

    await connection.commit();

    console.log("All JSON records imported successfully!");
    console.log("Facilities:", facilities.length);
    console.log("Staff:", staff.length);
    console.log("Inspections:", inspections.length);
    console.log("Complaints:", complaints.length);
  } catch (error) {
    await connection.rollback();
    console.error("Import failed:", error.message);
  } finally {
    connection.release();
    await db.end();
  }
}

importData();
