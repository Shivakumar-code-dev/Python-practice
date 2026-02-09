Student_name=input("Enter the student name:")
Age=int(input("Enter the age of student: "))
Marks1=int(input("Enter the student marksin sub1:"))
Marks2=int(input("Enter the student marks in sub2:"))
Marks3=int(input("Enter the student marks in sub3:"))
Total=Marks1+Marks2+Marks3
Average=Total/3
if Marks1>35 and Marks2>35 and Marks3>35:
   Result="pass"
else:
   Result="fail"
if Average>80:
    Grade="A"
elif Average>60:
    Grade="B"
elif Average>35:
    Grade="C"
else:
    Grade="fail"

Other_age=int(input("Enter the other student age to compare: "))
Age_diff=abs(Age-Other_age)

print("\n------Student Result------")
print("Name: ",Student_name)
print("Age: ",Age)
print("Marks1: ",Marks1)
print("Marks2: ",Marks2)
print("Marks3: ",Marks3)
print("Total: ",Total)
print("Average: ",Average)
print("Result: ",Result)
print("Grade: ",Grade)
print("Age difference with other student: ",Age_diff)
print("---------------------------")