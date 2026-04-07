import random

keepPlaying = True
pity = 10

while keepPlaying:
    pull = int(input("How many times do you want to pull? >> "))

    while pull > 0:
        pull -= 1
        pity -= 1
        print("Pity: ", pity)
        luck = random.randrange(1, 1001)
        if pity == 0:
            luck = random.randrange(785, 1001)
        if  luck <= 785:
            print("1 star")
        elif luck <= 970:
            print("2 star")
            pity = 10
        else:
            print("3 star")
            pity = 10