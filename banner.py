import random

luck = random.randrange(1, 11)

if  luck <= 6:
    print("1 star")
elif luck <= 9:
    print("2 star")
else:   print("3 star")