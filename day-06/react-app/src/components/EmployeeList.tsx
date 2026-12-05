
import type { Employee } from "../types";

interface Props {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: number) => void;
}

function EmployeeList({ employees, onEdit, onDelete }: Props) {
  return (
    <div>
      <h2>Employee List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>₹{emp.salary}</td>
              <td>
                <button onClick={() => alert(
                  `${emp.name}\n${emp.email}\n${emp.department}\n₹${emp.salary}`
                )}>
                  Details
                </button>

                <button onClick={() => onEdit(emp)}>
                  Edit
                </button>

                <button onClick={() => onDelete(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {employees.length === 0 && <p>No employees found.</p>}
    </div>
  );
}

export default EmployeeList;
