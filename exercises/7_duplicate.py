numbers = [10, 20, 30, 20, 40]

duplicate = set()

for num in numbers:
    if numbers.count(num) > 1:
        duplicate.add(num)

print("Duplicate:", duplicate)