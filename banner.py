import random
#.
luck = random.randrange(1, 1001)

if  luck <= 785:
    print("1 star")
elif luck <= 185:
    print("2 star")
else:   print("3 star")