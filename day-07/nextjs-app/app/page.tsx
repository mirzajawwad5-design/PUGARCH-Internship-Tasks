
"use client";

import { useEffect, useState } from "react";

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("IT");
  const [salary, setSalary] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("name");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  async function loadEmployees() {
    try {
      const res = await fetch("/api/employees");
      if (!res.ok) throw new Error("Failed to load employees");
      const data = await res.json();
      setEmployees(data);
    } catch {
      setMessage("Unable to load employees.");
    }
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  async function saveEmployee(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !salary || Number(salary) <= 0) {
      setMessage("Please enter valid employee details.");
      return;
    }

    const employee = {
      id: editingId ?? Date.now(),
      name: name.trim(),
      department,
      salary: Number(salary)
    };

    try {
      const res = await fetch("/api/employees", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee)
      });

      if (!res.ok) throw new Error("Save failed");

      setName("");
      setDepartment("IT");
      setSalary("");
      setEditingId(null);
      setMessage("Employee saved successfully!");
      await loadEmployees();
    } catch {
      setMessage("Unable to save employee.");
    }
  }

  function editEmployee(emp: Employee) {
    setEditingId(emp.id);
    setName(emp.name);
    setDepartment(emp.department);
    setSalary(String(emp.salary));
    setMessage("");
  }

  async function deleteEmployee(id: number) {
    if (!confirm("Are you sure you want to delete?")) return;

    try {
      const res = await fetch("/api/employees", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });

      if (!res.ok) throw new Error("Delete failed");

      setMessage("Employee deleted successfully!");
      await loadEmployees();
    } catch {
      setMessage("Unable to delete employee.");
    }
  }

  function showDetails(emp: Employee) {
    alert(
      `Name: ${emp.name}\nDepartment: ${emp.department}\nSalary: ₹${emp.salary}`
    );
  }

  const filteredEmployees = employees
    .filter((emp) => emp.name.toLowerCase().includes(search.toLowerCase()))
    .filter((emp) => filter === "All" || emp.department === filter)
    .sort((a, b) =>
      sort === "salary"
        ? a.salary - b.salary
        : a.name.localeCompare(b.name)
    );

  const averageSalary =
    employees.length > 0
      ? employees.reduce((total, emp) => total + emp.salary, 0) /
        employees.length
      : 0;

  const totalDepartments = new Set(
    employees.map((emp) => emp.department)
  ).size;

  return (
    <main className="container">
      <h1>Employee Management Dashboard</h1>

      <div className="stats">
        <div className="card">
          <h3>Total Employees</h3>
          <h2>{employees.length}</h2>
        </div>

        <div className="card">
          <h3>Average Salary</h3>
          <h2>₹{averageSalary.toFixed(2)}</h2>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <h2>{totalDepartments}</h2>
        </div>
      </div>

      {message && <p>{message}</p>}

      <form onSubmit={saveEmployee} className="form">
        <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>

        <input
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email is not required"
          disabled
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Marketing</option>
        </select>

        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          min="1"
          required
        />

        <button type="submit">
          {editingId ? "Update Employee" : "Add Employee"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setName("");
              setDepartment("IT");
              setSalary("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Search and Filter</h2>

      <input
        placeholder="Search employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>IT</option>
        <option>HR</option>
        <option>Finance</option>
        <option>Marketing</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="name">Sort by Name</option>
        <option value="salary">Sort by Salary</option>
      </select>

      <h2>Employee List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>₹{emp.salary}</td>
              <td>
                <button onClick={() => showDetails(emp)}>Details</button>
                <button onClick={() => editEmployee(emp)}>Edit</button>
                <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredEmployees.length === 0 && <p>No employees found.</p>}
    </main>
  );
}
