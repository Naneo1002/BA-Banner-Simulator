import random

pull = 10

while pull > 0:
    pull -= 1
    luck = random.randrange(1, 1001)
    if pull == 0:
        luck = random.randrange(785, 1001)
    if  luck <= 785:
        print("1 star")
    elif luck <= 970:
        print("2 star")
    else:   print("3 star")