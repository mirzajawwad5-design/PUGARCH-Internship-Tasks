import json

with open("csv-analysis/analyzer_students.json", "r") as file:
    students = json.load(file)

# Total records
print("Total Records:", len(students))

# Missing values
missing = 0

for student in students:
    for value in student.values():
        if value is None or value == "":
            missing += 1

print("Missing Values:", missing)

# Duplicate records
unique_students = []

duplicates = 0

for student in students:
    if student not in unique_students:
        unique_students.append(student)
    else:
        duplicates += 1

print("Duplicate Records:", duplicates)

# Average Marks
total_marks = 0

for student in students:
    total_marks += student["marks"]

average = total_marks / len(students)

print("Average Marks:", average)

# Minimum and Maximum Marks

marks = []

for student in students:
    marks.append(student["marks"])

print("Maximum Marks:", max(marks))
print("Minimum Marks:", min(marks))

# Department-wise Statistics

departments = {}

for student in students:
    department = student["department"]

    if department in departments:
        departments[department] += 1
    else:
        departments[department] = 1

print("Department-wise Statistics:")

for department, count in departments.items():
    print(department, ":", count)