text = "jawwad"

for char in text: #checks characters left to right
    if text.count(char) == 1: #how many times it comes
        print("First Unique:", char)
        break