// Estado del juego
const gameState = {
    round: 1,
    totalRounds: 3,
    score: 0,
    roundScore: 0,
    attempts: 0,
    maxAttempts: 10,
    verbSets: [
        // Ronda 1: okumak (leer)
        [
            { subject: 'ben', verb: 'okuyorum', subjectText: 'Ben', verbText: 'okuyorum' },
            { subject: 'sen', verb: 'okuyorsun', subjectText: 'Sen', verbText: 'okuyorsun' },
            { subject: 'o', verb: 'okuyor', subjectText: 'O', verbText: 'okuyor' }
        ],
        // Ronda 2: yazmak (escribir)
        [
            { subject: 'ben', verb: 'yazıyorum', subjectText: 'Ben', verbText: 'yazıyorum' },
            { subject: 'sen', verb: 'yazıyorsun', subjectText: 'Sen', verbText: 'yazıyorsun' },
            { subject: 'o', verb: 'yazıyor', subjectText: 'O', verbText: 'yazıyor' }
        ],
        // Ronda 3: gelmek (venir)
        [
            { subject: 'ben', verb: 'geliyorum', subjectText: 'Ben', verbText: 'geliyorum' },
            { subject: 'sen', verb: 'geliyorsun', subjectText: 'Sen', verbText: 'geliyorsun' },
            { subject: 'o', verb: 'geliyor', subjectText: 'O', verbText: 'geliyor' }
        ]
    ],
    matched: 0
};

function initVerbMatching() {
    // Reiniciar juego completo
    gameState.round = 1;
    gameState.score = 0;
    gameState.attempts = 0;
    gameState.roundScore = 0;
    gameState.matched = 0;
    
    startRound();
}

function startRound() {
    gameState.roundScore = 0;
    gameState.attempts = 0;
    gameState.matched = 0;
    
    const currentSet = gameState.verbSets[gameState.round - 1];
    
    // Mezclar las tarjetas
    const shuffledSubjects = [...currentSet].sort(() => Math.random() - 0.5);
    const shuffledVerbs = [...currentSet].sort(() => Math.random() - 0.5);
    
    // Renderizar tarjetas de sujetos
    const subjectsContainer = document.querySelector('.verb-subjects');
    subjectsContainer.innerHTML = '';
    shuffledSubjects.forEach(item => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.dataset.subject = item.subject;
        card.textContent = item.subjectText;
        card.addEventListener('click', () => selectVerbCard(card, 'subject'));
        subjectsContainer.appendChild(card);
    });
    
    // Renderizar tarjetas de verbos
    const verbsContainer = document.querySelector('.verb-forms');
    verbsContainer.innerHTML = '';
    shuffledVerbs.forEach(item => {
        const card = document.createElement('div');
        card.className = 'verb-card';
        card.dataset.form = item.subject;
        card.textContent = item.verbText;
        card.addEventListener('click', () => selectVerbCard(card, 'verb'));
        verbsContainer.appendChild(card);
    });
    
    updateGameInfo();
    document.getElementById('verb-match-result').innerHTML = '';
}

function updateGameInfo() {
    const infoHTML = `
        <div class="game-info">
            <div class="info-item">
                <span class="info-label">🎯 Ronda:</span>
                <span class="info-value">${gameState.round}/${gameState.totalRounds}</span>
            </div>
            <div class="info-item">
                <span class="info-label">⭐ Puntos:</span>
                <span class="info-value">${gameState.score}</span>
            </div>
            <div class="info-item">
                <span class="info-label">🎲 Intentos:</span>
                <span class="info-value">${gameState.attempts}/${gameState.maxAttempts}</span>
            </div>
            <div class="info-item">
                <span class="info-label">✅ Parejas:</span>
                <span class="info-value">${gameState.matched}/3</span>
            </div>
        </div>
    `;
    
    let gameInfoDiv = document.getElementById('game-info');
    if (!gameInfoDiv) {
        gameInfoDiv = document.createElement('div');
        gameInfoDiv.id = 'game-info';
        document.getElementById('verb-matching').insertAdjacentElement('beforebegin', gameInfoDiv);
    }
    gameInfoDiv.innerHTML = infoHTML;
}

function selectVerbCard(card, type) {
    if (card.classList.contains('matched')) return;
    
    // Deseleccionar otros del mismo tipo
    const selector = type === 'subject' ? '.subject-card.selected' : '.verb-card.selected';
    document.querySelectorAll(selector).forEach(selected => {
        selected.classList.remove('selected');
    });
    
    card.classList.add('selected');
    
    // Verificar si hay match
    const selectedSubject = document.querySelector('.subject-card.selected');
    const selectedVerb = document.querySelector('.verb-card.selected');
    
    if (selectedSubject && selectedVerb) {
        checkVerbMatch(selectedSubject, selectedVerb);
    }
}

function checkVerbMatch(subjectCard, verbCard) {
    gameState.attempts++;
    
    setTimeout(() => {
        const isMatch = subjectCard.dataset.subject === verbCard.dataset.form;
        
        if (isMatch) {
            // Match correcto
            subjectCard.classList.remove('selected');
            verbCard.classList.remove('selected');
            subjectCard.classList.add('matched');
            verbCard.classList.add('matched');
            
            gameState.matched++;
            
            // Calcular puntos: más puntos por menos intentos
            const points = Math.max(100 - (gameState.attempts * 5), 50);
            gameState.roundScore += points;
            gameState.score += points;
            
            // Mostrar feedback positivo
            showFeedback(`¡Correcto! +${points} puntos`, 'correct');
            
            // Verificar si completó la ronda
            if (gameState.matched === 3) {
                completeRound();
            }
        } else {
            // Match incorrecto
            subjectCard.classList.remove('selected');
            verbCard.classList.remove('selected');
            
            // Penalización de 10 puntos
            gameState.score = Math.max(0, gameState.score - 10);
            
            showFeedback('Incorrecto. -10 puntos', 'incorrect');
        }
        
        updateGameInfo();
        
        // Verificar si se acabaron los intentos
        if (gameState.attempts >= gameState.maxAttempts && gameState.matched < 3) {
            gameOver();
        }
    }, 500);
}

function showFeedback(message, type) {
    const resultDiv = document.getElementById('verb-match-result');
    resultDiv.innerHTML = `<div class="result ${type}">${message}</div>`;
    
    setTimeout(() => {
        if (resultDiv.querySelector('.result:not(.final)')) {
            resultDiv.innerHTML = '';
        }
    }, 2000);
}

function completeRound() {
    const bonus = gameState.attempts <= 5 ? 200 : gameState.attempts <= 7 ? 100 : 50;
    gameState.score += bonus;
    
    const resultDiv = document.getElementById('verb-match-result');
    
    if (gameState.round < gameState.totalRounds) {
        resultDiv.innerHTML = `
            <div class="result correct final">
                🎉 ¡Ronda ${gameState.round} completada!<br>
                Puntos de la ronda: ${gameState.roundScore}<br>
                Bonus: +${bonus} puntos<br>
                <button onclick="nextRound()" class="next-round-btn">Siguiente Ronda ➡️</button>
            </div>
        `;
    } else {
        endGame();
    }
    
    updateGameInfo();
}

function nextRound() {
    gameState.round++;
    startRound();
}

function endGame() {
    let performance = '';
    let emoji = '';
    
    if (gameState.score >= 1500) {
        performance = '¡MAESTRO! 🏆';
        emoji = '🌟';
    } else if (gameState.score >= 1000) {
        performance = '¡Excelente! 👏';
        emoji = '⭐';
    } else if (gameState.score >= 600) {
        performance = '¡Bien hecho! 👍';
        emoji = '✨';
    } else {
        performance = '¡Sigue practicando! 💪';
        emoji = '📚';
    }
    
    const resultDiv = document.getElementById('verb-match-result');
    resultDiv.innerHTML = `
        <div class="result correct final">
            ${emoji} ${performance} ${emoji}<br><br>
            <strong>Puntuación Final: ${gameState.score} puntos</strong><br>
            Has completado las ${gameState.totalRounds} rondas<br><br>
            <button onclick="initVerbMatching()" class="next-round-btn">🔄 Jugar de Nuevo</button>
        </div>
    `;
}

function gameOver() {
    const resultDiv = document.getElementById('verb-match-result');
    resultDiv.innerHTML = `
        <div class="result incorrect final">
            ⏱️ Se acabaron los intentos<br>
            Puntuación: ${gameState.score} puntos<br>
            Rondas completadas: ${gameState.round - 1}/${gameState.totalRounds}<br><br>
            <button onclick="initVerbMatching()" class="next-round-btn">🔄 Intentar de Nuevo</button>
        </div>
    `;
}

// Inicializar el juego cuando cargue la página
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('verb-matching')) {
        initVerbMatching();
    }
});