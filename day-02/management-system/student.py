
import json
import os

file_path = os.path.join(os.path.dirname(__file__), "students.json")


# Load students from JSON
def load_students():
    try:
        with open(file_path, "r") as file:
            return json.load(file)

    except FileNotFoundError:
        return []

    except json.JSONDecodeError:
        print("Invalid JSON file.")
        return []


# Save students to JSON
def save_students(students):
    try:
        with open(file_path, "w") as file:
            json.dump(students, file, indent=4)

    except OSError:
        print("Error saving student data.")


# Add Student
def add_student():
    students = load_students()

    try:
        student_id = int(input("Enter student ID: "))

        for student in students:
            if student["id"] == student_id:
                print("Student ID already exists.")
                return

        name = input("Enter student name: ")
        age = int(input("Enter student age: "))
        marks = float(input("Enter student marks: "))
        department = input("Enter department: ")

        if age <= 0 or marks < 0 or marks > 100:
            print("Invalid age or marks.")
            return

        student = {
            "id": student_id,
            "name": name,
            "age": age,
            "marks": marks,
            "department": department
        }

        students.append(student)
        save_students(students)

        print("Student added successfully!")

    except ValueError:
        print("Please enter valid numeric values.")


# Display Students
def display_students():
    students = load_students()

    if not students:
        print("No students found.")
        return

    for student in students:
        print(student)


# Update Student
def update_student():
    students = load_students()

    try:
        student_id = int(input("Enter student ID to update: "))

        for student in students:
            if student["id"] == student_id:

                name = input("Enter new name: ")
                age = input("Enter new age: ")
                marks = input("Enter new marks: ")
                department = input("Enter new department: ")

                if name:
                    student["name"] = name

                if age:
                    student["age"] = int(age)

                if marks:
                    new_marks = float(marks)

                    if new_marks < 0 or new_marks > 100:
                        print("Marks must be between 0 and 100.")
                        return

                    student["marks"] = new_marks

                if department:
                    student["department"] = department

                if student["age"] <= 0:
                    print("Invalid age.")
                    return

                save_students(students)
                print("Student updated successfully!")
                return

        print("Student not found.")

    except ValueError:
        print("Please enter valid values.")


# Delete Student
def delete_student():
    students = load_students()

    try:
        student_id = int(input("Enter student ID to delete: "))

        for student in students:
            if student["id"] == student_id:
                students.remove(student)
                save_students(students)
                print("Student deleted successfully!")
                return

        print("Student not found.")

    except ValueError:
        print("Enter a valid student ID.")


# Search Student
def search_student():
    students = load_students()

    search_name = input("Enter student name: ").lower()

    found = False

    for student in students:
        if search_name in student["name"].lower():
            print(student)
            found = True

    if not found:
        print("Student not found.")


# Filter Students
def filter_students():
    students = load_students()

    department = input("Enter department: ").lower()

    found = False

    for student in students:
        if student["department"].lower() == department:
            print(student)
            found = True

    if not found:
        print("No students found in this department.")


# Sort Students
def sort_students():
    students = load_students()

    print("1. Sort by Name")
    print("2. Sort by Marks")
    print("3. Sort by Age")

    try:
        choice = int(input("Enter choice: "))

        if choice == 1:
            students.sort(key=lambda x: x["name"].lower())

        elif choice == 2:
            students.sort(key=lambda x: x["marks"], reverse=True)

        elif choice == 3:
            students.sort(key=lambda x: x["age"])

        else:
            print("Invalid choice.")
            return

        for student in students:
            print(student)

    except ValueError:
        print("Enter a valid choice.")


# Student Statistics
def statistics():
    students = load_students()

    if not students:
        print("No student data available.")
        return

    marks = []

    for student in students:
        marks.append(student["marks"])

    print("Total Students:", len(students))
    print("Average Marks:", sum(marks) / len(marks))
    print("Highest Marks:", max(marks))
    print("Lowest Marks:", min(marks))


# Main Menu
def main():

    while True:

        print("\n===== STUDENT MANAGEMENT SYSTEM =====")
        print("1. Add Student")
        print("2. Display Students")
        print("3. Update Student")
        print("4. Delete Student")
        print("5. Search Student")
        print("6. Filter Students")
        print("7. Sort Students")
        print("8. Statistics")
        print("9. Exit")

        try:
            choice = int(input("Enter your choice: "))

            if choice == 1:
                add_student()

            elif choice == 2:
                display_students()

            elif choice == 3:
                update_student()

            elif choice == 4:
                delete_student()

            elif choice == 5:
                search_student()

            elif choice == 6:
                filter_students()

            elif choice == 7:
                sort_students()

            elif choice == 8:
                statistics()

            elif choice == 9:
                print("Thank you for using Student Management System!")
                break

            else:
                print("Invalid choice. Try again.")

        except ValueError:
            print("Please enter a valid menu number.")


main()
