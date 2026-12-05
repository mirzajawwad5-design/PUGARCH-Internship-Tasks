
import { useState } from "react";
import type { Employee } from "../types";

interface Props {
  onSave: (employee: Employee) => void;
  editing: Employee | null;
}

function EmployeeForm({ onSave, editing }: Props) {
  const [name, setName] = useState(editing?.name ?? "");
  const [email, setEmail] = useState(editing?.email ?? "");
  const [department, setDepartment] = useState(editing?.department ?? "IT");
  const [salary, setSalary] = useState(String(editing?.salary ?? ""));

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !salary) {
      alert("Please fill all fields");
      return;
    }

    if (Number(salary) <= 0) {
      alert("Salary must be greater than zero");
      return;
    }

    onSave({
      id: editing?.id ?? Date.now(),
      name: name.trim(),
      email: email.trim(),
      department,
      salary: Number(salary)
    });

    setName("");
    setEmail("");
    setDepartment("IT");
    setSalary("");
  }

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <h2>{editing ? "Edit Employee" : "Add Employee"}</h2>

      <input
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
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
        {editing ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}

export default EmployeeForm;
