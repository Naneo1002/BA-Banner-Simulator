// Game state
let gameState = {
    pity: 10,
    pyroxene: 0,
    stats: {
        '1 star': 0,
        '2 star': 0,
        '3 star': 0,
        'total': 0
    },
    pullHistory: []
};

const pullBtn = document.getElementById('pullBtn');
const resetBtn = document.getElementById('resetBtn');
const pullCountInput = document.getElementById('pullCount');

// Event listeners
pullBtn.addEventListener('click', performPulls);
resetBtn.addEventListener('click', resetSession);

function determineRarity(luck, pity) {
    // If pity is 0, force a guaranteed pull
    if (pity === 0) {
        luck = Math.floor(Math.random() * (1001 - 786)) + 786;
    }

    if (luck <= 785) {
        return { rarity: '1 star', resetPity: 10 };
    } else if (luck <= 970) {
        return { rarity: '2 star', resetPity: 10 };
    } else {
        return { rarity: '3 star', resetPity: 10 };
    }
}

function performPulls() {
    const numPulls = parseInt(pullCountInput.value);

    if (isNaN(numPulls) || numPulls <= 0) {
        alert('Please enter a positive number!');
        return;
    }

    for (let i = 0; i < numPulls; i++) {
        gameState.pity -= 1;
        gameState.pyroxene += 120;

        const luck = Math.floor(Math.random() * 1000) + 1;
        const result = determineRarity(luck, gameState.pity);

        gameState.stats[result.rarity] += 1;
        gameState.stats['total'] += 1;

        // Reset pity if not 1 star
        if (result.rarity !== '1 star') {
            gameState.pity = result.resetPity;
        }

        // Add to pull history
        gameState.pullHistory.push({
            number: gameState.stats['total'],
            rarity: result.rarity,
            pity: gameState.pity
        });
    }

    updateDisplay();
}

function updateDisplay() {
    // Update pity and pyroxene display
    document.getElementById('currentPity').textContent = gameState.pity;
    document.getElementById('pyroxene').textContent = gameState.pyroxene;

    // Update pulls display
    const pullsDisplay = document.getElementById('pullsDisplay');
    pullsDisplay.innerHTML = '';

    if (gameState.pullHistory.length === 0) {
        pullsDisplay.innerHTML = '<p class="placeholder">No pulls yet...</p>';
    } else {
        // Show last 20 pulls
        const recentPulls = gameState.pullHistory.slice(-20).reverse();
        recentPulls.forEach(pull => {
            const rarityClass = pull.rarity.replace(' ', '-').toLowerCase();
            const div = document.createElement('div');
            div.className = `pull-item ${rarityClass}`;
            div.textContent = `Pull #${pull.number}: ${pull.rarity} (Pity: ${pull.pity})`;
            pullsDisplay.appendChild(div);
        });
    }

    // Update stats
    const total = gameState.stats['total'];
    document.getElementById('totalPulls').textContent = total;

    if (total === 0) {
        document.getElementById('oneStar').textContent = 0;
        document.getElementById('oneStarPercent').textContent = '(0.0%)';
        document.getElementById('twoStar').textContent = 0;
        document.getElementById('twoStarPercent').textContent = '(0.0%)';
        document.getElementById('threeStar').textContent = 0;
        document.getElementById('threeStarPercent').textContent = '(0.0%)';
    } else {
        const oneStarCount = gameState.stats['1 star'];
        const twoStarCount = gameState.stats['2 star'];
        const threeStarCount = gameState.stats['3 star'];

        const oneStarPercent = (oneStarCount / total * 100).toFixed(1);
        const twoStarPercent = (twoStarCount / total * 100).toFixed(1);
        const threeStarPercent = (threeStarCount / total * 100).toFixed(1);

        document.getElementById('oneStar').textContent = oneStarCount;
        document.getElementById('oneStarPercent').textContent = `(${oneStarPercent}%)`;
        document.getElementById('twoStar').textContent = twoStarCount;
        document.getElementById('twoStarPercent').textContent = `(${twoStarPercent}%)`;
        document.getElementById('threeStar').textContent = threeStarCount;
        document.getElementById('threeStarPercent').textContent = `(${threeStarPercent}%)`;
    }
}

function resetSession() {
    if (confirm('Are you sure you want to reset the session? This cannot be undone.')) {
        gameState = {
            pity: 10,
            pyroxene: 0,
            stats: {
                '1 star': 0,
                '2 star': 0,
                '3 star': 0,
                'total': 0
            },
            pullHistory: []
        };
        updateDisplay();
        pullCountInput.value = 10;
    }
}

// Initial display update
updateDisplay();
