import random

def determine_rarity(luck, pity):
    """Determine rarity based on luck value and pity state"""
    if pity == 0:
        luck = random.randrange(786, 1001)
    
    if luck <= 785:
        return "1 star", 10  # No pity reset
    elif luck <= 970:
        return "2 star", 10  # Reset pity
    else:
        return "3 star", 10  # Reset pity

def perform_pulls(num_pulls, pity):
    """Perform multiple pulls and return final pity count"""
    for _ in range(num_pulls):
        pity -= 1
        print(f"Pity: {pity}")
        luck = random.randrange(1, 1001)
        rarity, reset_pity = determine_rarity(luck, pity)
        print(rarity)
        pity = reset_pity if rarity != "1 star" else pity
    return pity

# Main game loop
pity = 10
while True:
    pulls = int(input("How many times do you want to pull? >> "))
    pity = perform_pulls(pulls, pity)
    
    play_again = input("Continue? (y/n) >> ").lower()
    if play_again != 'y':
        break