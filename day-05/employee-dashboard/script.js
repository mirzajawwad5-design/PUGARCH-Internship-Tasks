let employees = [];

// Load employees from JSON
async function loadEmployees() {
    try {
        const response = await fetch("employees.json");

        if (!response.ok) {
            throw new Error("Unable to load employees");
        }

        employees = await response.json();

        displayEmployees();

    } catch (error) {
        alert(error.message);
    }
}

// Display employees
function displayEmployees() {

    const list = document.getElementById("employeeList");

    const search = document.getElementById("search").value.toLowerCase();
    const filter = document.getElementById("filter").value;
    const sort = document.getElementById("sort").value;

    let data = employees.filter(employee => {

        return employee.name.toLowerCase().includes(search) &&
            (filter === "" || employee.department === filter);

    });

    if (sort === "name") {
        data.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "salary") {
        data.sort((a, b) => a.salary - b.salary);
    }

    list.innerHTML = "";

    data.forEach(employee => {

        list.innerHTML += `
            <tr>
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
                <td>${employee.salary}</td>

                <td>
                    <button class="details"
                        onclick="viewEmployee(${employee.id})">
                        View
                    </button>

                    <button class="edit"
                        onclick="editEmployee(${employee.id})">
                        Edit
                    </button>

                    <button class="delete"
                        onclick="deleteEmployee(${employee.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

// Add and Update employee
function saveEmployee() {

    const id = document.getElementById("employeeId").value;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;
    const salary = Number(document.getElementById("salary").value);

    if (!name || !email || !department || !salary || salary < 0) {
        alert("Please enter valid employee details");
        return;
    }

    if (id) {

        const employee = employees.find(emp => emp.id == id);

        employee.name = name;
        employee.email = email;
        employee.department = department;
        employee.salary = salary;

    } else {

        const newEmployee = {
            id: Date.now(),
            name,
            email,
            department,
            salary
        };

        employees.push(newEmployee);
    }

    clearForm();
    displayEmployees();
}

// Edit employee
function editEmployee(id) {

    const employee = employees.find(emp => emp.id === id);

    document.getElementById("employeeId").value = employee.id;
    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("salary").value = employee.salary;
}

// Delete employee
function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete?")) {

        employees = employees.filter(emp => emp.id !== id);

        displayEmployees();
    }
}

// View employee details
function viewEmployee(id) {

    const employee = employees.find(emp => emp.id === id);

    alert(
        "Name: " + employee.name +
        "\nEmail: " + employee.email +
        "\nDepartment: " + employee.department +
        "\nSalary: " + employee.salary
    );
}

// Clear form
function clearForm() {

    document.getElementById("employeeId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";
    document.getElementById("salary").value = "";
}

// Search, filter and sort events
document.getElementById("search").addEventListener("input", displayEmployees);

document.getElementById("filter").addEventListener("change", displayEmployees);

document.getElementById("sort").addEventListener("change", displayEmployees);

// Start application
loadEmployees();