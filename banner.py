import random

def determine_rarity(luck, pity):
    # Determine rarity based on luck value and pity state
    if pity == 0:
        luck = random.randrange(786, 1001)
    
    if luck <= 785:
        return "1 star", 10 
    elif luck <= 970:
        return "2 star", 10
    else:
        return "3 star", 10

def perform_pulls(num_pulls, pity, pyroxene):
    # Perform multiple pulls and return final pity count
    for i in range(num_pulls):
        pity -= 1
        pyroxene += 120
        luck = random.randrange(1, 1001)
        rarity, reset_pity = determine_rarity(luck, pity)
        
        # Update stats
        stats[rarity] += 1
        stats['total'] += 1
        
        # Display pull info
        print(f"  Pull {i+1}/{num_pulls}: {rarity} | Pity: {pity}")
        pity = reset_pity if rarity != "1 star" else pity
    return pity, pyroxene

def display_stats(stats, pyroxene):
    """Display session statistics"""
    print("="*50)
    print("SESSION STATISTICS")
    print("="*50)
    total = stats['total']
    if total == 0:
        print("No pulls yet!")
        return
    
    print(f"Total Pulls: {total}")
    print(f"Pyroxene Spent: {pyroxene}")
    print("-"*50)
    print(f"1 Star: {stats['1 star']} ({stats['1 star']/total*100:.1f}%)")
    print(f"2 Star: {stats['2 star']} ({stats['2 star']/total*100:.1f}%)")
    print(f"3 Star: {stats['3 star']} ({stats['3 star']/total*100:.1f}%)")
    print("="*50 + "\n")

# Main game loop
pity = 10
pyroxene = 0
stats = {'1 star': 0, '2 star': 0, '3 star': 0, 'total': 0}

print("="*50)
print("BANNER SIMULATOR")
print("="*50 + "\n")

while True:
    pulls = int(input("How many times do you want to pull? >> "))
    if pulls <= 0:
        print("Please enter a positive number!\n")
        continue
    
    print()
    pity, pyroxene = perform_pulls(pulls, pity, pyroxene)
    print()
    display_stats(stats, pyroxene)
    
    play_again = input("Continue? (y/n) >> ").lower()
    if play_again != 'y':
        break

print("\nThanks for playing!")
display_stats(stats, pyroxene)