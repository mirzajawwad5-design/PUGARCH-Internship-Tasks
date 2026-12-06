import { NextResponse } from "next/server";

let employees = [
  { id: 1, name: "Rahul", department: "IT", salary: 35000 },
  { id: 2, name: "Priya", department: "HR", salary: 30000 },
  { id: 3, name: "Amit", department: "Finance", salary: 40000 }
];

// GET
export async function GET() {
  return NextResponse.json(employees);
}

// POST
export async function POST(request: Request) {
  const data = await request.json();

  const newEmployee = {
    id: Date.now(),
    ...data
  };

  employees.push(newEmployee);

  return NextResponse.json(newEmployee);
}

// PUT
export async function PUT(request: Request) {
  const data = await request.json();

  employees = employees.map((emp) =>
    emp.id === data.id ? data : emp
  );

  return NextResponse.json(employees);
}

// DELETE
export async function DELETE(request: Request) {
  const { id } = await request.json();

  employees = employees.filter((emp) => emp.id !== id);

  return NextResponse.json(employees);
}
