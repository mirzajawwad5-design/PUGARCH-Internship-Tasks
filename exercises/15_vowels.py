text = "hello world"

vowels = "aeiou"
count = 0

for char in text:
    if char in vowels:
        count += 1

print("Total Vowels:", count)