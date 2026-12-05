
import { useEffect, useState } from "react";
import type { Employee } from "./types";
import { employees as sampleEmployees } from "./employees";

import Dashboard from "./components/Dashboard";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";

function App() {
  const [employees, setEmployees] = useState<Employee[]>(sampleEmployees);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState("name");
  const [editing, setEditing] = useState<Employee | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadEmployees() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data = await response.json();

        const apiEmployees: Employee[] = data.map(
          (user: { id: number; name: string; email: string }, index: number) => ({
            id: user.id + 100,
            name: user.name,
            email: user.email,
            department: ["IT", "HR", "Finance"][index % 3],
            salary: 25000 + index * 3000
          })
        );

        setEmployees(apiEmployees);
      } catch {
        setMessage("API unavailable. Showing sample employees.");
      }
    }

    loadEmployees();
  }, []);

  function saveEmployee(employee: Employee) {
    if (editing) {
      setEmployees((previous) =>
        previous.map((emp) =>
          emp.id === employee.id ? employee : emp
        )
      );
      setEditing(null);
    } else {
      setEmployees((previous) => [...previous, employee]);
    }
  }

  function deleteEmployee(id: number) {
    if (window.confirm("Delete this employee?")) {
      setEmployees((previous) =>
        previous.filter((emp) => emp.id !== id)
      );
    }
  }

  const filteredEmployees = employees
    .filter((emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((emp) =>
      department === "All" || emp.department === department
    )
    .sort((a, b) =>
      sort === "salary"
        ? a.salary - b.salary
        : a.name.localeCompare(b.name)
    );

  return (
    <div className="container">
      <h1>Employee Management Dashboard</h1>

      <Dashboard employees={employees} />

      {message && <p>{message}</p>}

      <EmployeeForm
        key={editing?.id ?? "new"}
        editing={editing}
        onSave={saveEmployee}
      />

      <h2>Search and Filter</h2>

      <input
        placeholder="Search employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option>All</option>
        <option>IT</option>
        <option>HR</option>
        <option>Finance</option>
        <option>Marketing</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="name">Sort by Name</option>
        <option value="salary">Sort by Salary</option>
      </select>

      <EmployeeList
        employees={filteredEmployees}
        onEdit={setEditing}
        onDelete={deleteEmployee}
      />
    </div>
  );
}

export default App;
