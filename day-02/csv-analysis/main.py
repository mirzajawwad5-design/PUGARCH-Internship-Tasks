import os
import csv

students = []

# Step 1: Read CSV File
file_path = os.path.join(os.path.dirname(__file__), "students.csv")

with open(file_path, "r") as file:
    reader = csv.DictReader(file)

    for student in reader:
        students.append(student)


# Step 2: Count Total Records
print("\nTotal Students:", len(students))


# Step 3: Display All Students
print("\n--- Student Records ---")

for student in students:
    print(student)


# Step 4: Find Missing Values
print("\n--- Missing Values ---")

for student in students:
    for key, value in student.items():
        if value == "":
            print("Missing value:", key)


# Step 5: Find Duplicate Records
print("\n--- Duplicate Records ---")

unique_students = []
duplicates = []

for student in students:
    if student in unique_students:
        duplicates.append(student)
    else:
        unique_students.append(student)

print("Duplicate Count:", len(duplicates))

for student in duplicates:
    print(student)


# Step 6: Calculate Average Marks
print("\n--- Average Marks ---")

total_marks = 0

for student in students:
    total_marks += float(student["marks"])

average = total_marks / len(students)

print("Average Marks:", average)


# Step 7: Find Minimum and Maximum Marks
print("\n--- Minimum and Maximum Marks ---")

marks = []

for student in students:
    marks.append(float(student["marks"]))

print("Minimum Marks:", min(marks))
print("Maximum Marks:", max(marks))


# Step 8: Department-wise Statistics
print("\n--- Department Statistics ---")

departments = {}

for student in students:
    department = student["department"]

    if department not in departments:
        departments[department] = 0

    departments[department] += 1

for department, count in departments.items():
    print(department, ":", count)
