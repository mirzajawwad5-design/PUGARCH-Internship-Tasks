
employees = []


def add_employee():
    emp_id = int(input("Enter Employee ID: "))
    name = input("Enter Employee Name: ")
    department = input("Enter Department: ")
    salary = float(input("Enter Salary: "))

    employee = {
        "id": emp_id,
        "name": name,
        "department": department,
        "salary": salary
    }

    employees.append(employee)
    print("Employee Added Successfully!")


def update_employee():
    emp_id = int(input("Enter Employee ID to Update: "))

    for emp in employees:
        if emp["id"] == emp_id:
            emp["name"] = input("Enter New Name: ")
            emp["department"] = input("Enter New Department: ")
            emp["salary"] = float(input("Enter New Salary: "))

            print("Employee Updated Successfully!")
            return

    print("Employee Not Found!")


def delete_employee():
    emp_id = int(input("Enter Employee ID to Delete: "))

    for emp in employees:
        if emp["id"] == emp_id:
            employees.remove(emp)
            print("Employee Deleted Successfully!")
            return

    print("Employee Not Found!")


def search_employee():
    emp_id = int(input("Enter Employee ID to Search: "))

    for emp in employees:
        if emp["id"] == emp_id:
            print(emp)
            return

    print("Employee Not Found!")


def list_employees():
    if len(employees) == 0:
        print("No Employees Found!")
    else:
        for emp in employees:
            print(emp)


def highest_salary():
    if len(employees) == 0:
        print("No Employee Data!")
        return

    highest = max(employees, key=lambda emp: emp["salary"])
    print("Highest Salary Employee:", highest)


def average_salary():
    if len(employees) == 0:
        print("No Employee Data!")
        return

    total = 0

    for emp in employees:
        total += emp["salary"]

    average = total / len(employees)

    print("Average Salary:", average)


def department_filter():
    department = input("Enter Department: ")

    found = False

    for emp in employees:
        if emp["department"].lower() == department.lower():
            print(emp)
            found = True

    if not found:
        print("No Employee Found in this Department!")


while True:

    print("\n===== EMPLOYEE MANAGEMENT SYSTEM =====")
    print("1. Add Employee")
    print("2. Update Employee")
    print("3. Delete Employee")
    print("4. Search Employee")
    print("5. List Employees")
    print("6. Highest Salary")
    print("7. Average Salary")
    print("8. Department Filter")
    print("9. Exit")

    choice = input("Enter Your Choice: ")

    if choice == "1":
        add_employee()

    elif choice == "2":
        update_employee()

    elif choice == "3":
        delete_employee()

    elif choice == "4":
        search_employee()

    elif choice == "5":
        list_employees()

    elif choice == "6":
        highest_salary()

    elif choice == "7":
        average_salary()

    elif choice == "8":
        department_filter()

    elif choice == "9":
        print("Thank You!")
        break

    else:
        print("Invalid Choice!")
