
import type { Employee } from "../types";

interface Props {
  employees: Employee[];
}

function Dashboard({ employees }: Props) {
  const averageSalary =
    employees.length > 0
      ? employees.reduce((total, emp) => total + emp.salary, 0) /
        employees.length
      : 0;

  const departments = new Set(
    employees.map((emp) => emp.department)
  ).size;

  return (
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
        <h2>{departments}</h2>
      </div>
    </div>
  );
}

export default Dashboard;
