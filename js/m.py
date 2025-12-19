n = 5
ch = ord("A")
for rows in range(n):
    print("" * rows , end=" ")
    for col in range(rows+1):
        print(chr(ch),end=" ")
        ch += 1
    print()
