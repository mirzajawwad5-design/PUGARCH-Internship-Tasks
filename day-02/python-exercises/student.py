
import json

students = []

# Load students from JSON file
def load_students():

    global students

    try:
        with open("students.json", "r") as file:
            students = json.load(file)

    except FileNotFoundError:
        students = []


# Save students to JSON file
def save_students():

    with open("students.json", "w") as file:
        json.dump(students, file, indent=4)


# Add Student
def add_student():

    name = input("Enter student name: ")
    age = int(input("Enter student age: "))
    marks = float(input("Enter student marks: "))

    student = {
        "name": name,
        "age": age,
        "marks": marks
    }

    students.append(student)

    save_students()

    print("Student added successfully!")


# Display Students
def display_students():

    if not students:
        print("No students found!")
        return

    for student in students:
        print(student)


# Search Student
def search_student():

    search_name = input("Enter student name to search: ")

    for student in students:

        if student["name"].lower() == search_name.lower():
            print("Student found!")
            print(student)
            return

    print("Student not found!")


# Delete Student
def delete_student():

    delete_name = input("Enter student name to delete: ")

    for student in students:

        if student["name"].lower() == delete_name.lower():

            students.remove(student)

            save_students()

            print("Student deleted successfully!")
            return

    print("Student not found!")


# Main Program
load_students()

while True:

    print("\n==============================")
    print("   STUDENT MANAGEMENT SYSTEM")
    print("==============================")

    print("1. Add Student")
    print("2. Display Students")
    print("3. Search Student")
    print("4. Delete Student")
    print("5. Exit")

    choice = input("Enter your choice: ")

    if choice == "1":
        add_student()

    elif choice == "2":
        display_students()

    elif choice == "3":
        search_student()

    elif choice == "4":
        delete_student()

    elif choice == "5":
        print("Program closed!")
        break

    else:
        print("Invalid choice!")
