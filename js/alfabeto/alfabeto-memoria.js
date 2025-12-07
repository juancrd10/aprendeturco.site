const memoryGame = {
    currentLevel: 1,
    totalLevels: 10,
    score: 0,
    streak: 0,
    maxStreak: 0,
    lives: 10,
    maxLives: 10,
    hintsLeft: 3,
    timer: 0,
    timerInterval: null,
    flippedCards: [],
    matchedPairs: 0,
    canFlip: true,
    levelStartTime: 0,
    totalTime: 0,
    
    // Pool de letras turcas con pronunciaciones
    letterPairs: [
        { letter: 'A', pronunciation: 'a' },
        { letter: 'B', pronunciation: 'be' },
        { letter: 'C', pronunciation: 'ye' },
        { letter: 'Ç', pronunciation: 'che' },
        { letter: 'D', pronunciation: 'de' },
        { letter: 'E', pronunciation: 'e' },
        { letter: 'F', pronunciation: 'fe' },
        { letter: 'G', pronunciation: 'gue' },
        { letter: 'Ğ', pronunciation: 'yumuşak ge' },
        { letter: 'H', pronunciation: 'he' },
        { letter: 'I', pronunciation: 'ı' },
        { letter: 'İ', pronunciation: 'i' },
        { letter: 'J', pronunciation: 'ye' },
        { letter: 'K', pronunciation: 'ka' },
        { letter: 'L', pronunciation: 'le' },
        { letter: 'M', pronunciation: 'me' },
        { letter: 'N', pronunciation: 'ne' },
        { letter: 'O', pronunciation: 'o' },
        { letter: 'Ö', pronunciation: 'ö' },
        { letter: 'P', pronunciation: 'pe' },
        { letter: 'R', pronunciation: 're' },
        { letter: 'S', pronunciation: 'se' },
        { letter: 'Ş', pronunciation: 'she' },
        { letter: 'T', pronunciation: 'te' },
        { letter: 'U', pronunciation: 'u' },
        { letter: 'Ü', pronunciation: 'ü' },
        { letter: 'V', pronunciation: 've' },
        { letter: 'Y', pronunciation: 'ye' },
        { letter: 'Z', pronunciation: 'ze' }
    ],
    
    init() {
        this.startTimer();
        this.generateLevel();
        this.updateUI();
    },
    
    generateLevel() {
        const pairsCount = Math.min(6, 4 + Math.floor(this.currentLevel / 2));
        const selectedPairs = this.getRandomPairs(pairsCount);
        const cards = this.createCards(selectedPairs);
        this.shuffle(cards);
        this.renderCards(cards);
        this.matchedPairs = 0;
        this.levelStartTime = Date.now();
        this.updateProgress();
    },
    
    getRandomPairs(count) {
        const shuffled = [...this.letterPairs].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    },
    
    createCards(pairs) {
        const cards = [];
        pairs.forEach((pair, index) => {
            // Carta con letra
            cards.push({
                id: `letter-${index}`,
                pairId: index,
                type: 'letter',
                content: pair.letter,
                matched: false
            });
            // Carta con pronunciación
            cards.push({
                id: `pronunciation-${index}`,
                pairId: index,
                type: 'pronunciation',
                content: pair.pronunciation,
                matched: false
            });
        });
        return cards;
    },
    
    shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    },
    
    renderCards(cards) {
        const board = document.getElementById('game-board');
        board.innerHTML = '';
        
        const gridColumns = cards.length <= 8 ? 4 : (cards.length <= 12 ? 4 : 4);
        board.style.gridTemplateColumns = `repeat(${gridColumns}, 1fr)`;
        
        cards.forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.className = 'memory-card';
            cardElement.dataset.id = card.id;
            cardElement.dataset.pairId = card.pairId;
            cardElement.dataset.type = card.type;
            
            cardElement.innerHTML = `
                <div class="card-face card-front">
                    ?
                </div>
                <div class="card-face card-back">
                    <span class="card-type">${card.type === 'letter' ? 'Letra' : 'Sonido'}</span>
                    ${card.type === 'letter' ? 
                        `<div class="card-letter">${card.content}</div>` :
                        `<div class="card-pronunciation">${card.content}</div>`
                    }
                </div>
            `;
            
            cardElement.addEventListener('click', () => this.flipCard(cardElement, card));
            board.appendChild(cardElement);
        });
    },
    
    flipCard(cardElement, card) {
        if (!this.canFlip || cardElement.classList.contains('flip') || card.matched) {
            return;
        }
        
        cardElement.classList.add('flip');
        this.flippedCards.push({ element: cardElement, card: card });
        
        if (this.flippedCards.length === 2) {
            this.canFlip = false;
            setTimeout(() => this.checkMatch(), 800);
        }
    },
    
    checkMatch() {
        const [first, second] = this.flippedCards;
        
        if (first.card.pairId === second.card.pairId) {
            // Match correcto
            this.handleCorrectMatch(first, second);
        } else {
            // Match incorrecto
            this.handleIncorrectMatch(first, second);
        }
    },
    
    handleCorrectMatch(first, second) {
        first.element.classList.add('matched');
        second.element.classList.add('matched');
        first.card.matched = true;
        second.card.matched = true;
        
        this.matchedPairs++;
        this.streak++;
        this.maxStreak = Math.max(this.maxStreak, this.streak);
        
        const points = 100 + (this.streak * 20);
        this.score += points;
        
        this.showFeedback(`¡Correcto! +${points} puntos`, 'correct');
        this.updateUI();
        
        if (this.matchedPairs === this.getTotalPairs()) {
            setTimeout(() => this.completeLevel(), 1000);
        }
        
        this.flippedCards = [];
        this.canFlip = true;
    },
    
    handleIncorrectMatch(first, second) {
        first.element.classList.add('wrong');
        second.element.classList.add('wrong');
        
        this.streak = 0;
        this.lives--;
        
        this.showFeedback('¡Incorrecto! -1 vida', 'incorrect');
        this.updateUI();
        this.updateLivesDisplay();
        
        setTimeout(() => {
            first.element.classList.remove('flip', 'wrong');
            second.element.classList.remove('flip', 'wrong');
            this.flippedCards = [];
            this.canFlip = true;
            
            if (this.lives <= 0) {
                this.gameOver();
            }
        }, 1500);
    },

    updateLivesDisplay() {
        const livesElement = document.getElementById('lives');
        const hearts = '❤️'.repeat(this.lives) + '🖤'.repeat(this.maxLives - this.lives);
        livesElement.textContent = this.lives;
        livesElement.title = hearts;
    },
    
    getTotalPairs() {
        return Math.min(6, 4 + Math.floor(this.currentLevel / 2));
    },
    
    showFeedback(message, type) {
        const feedback = document.getElementById('feedback-message');
        feedback.textContent = message;
        feedback.className = `feedback-message ${type} show`;
        
        setTimeout(() => {
            feedback.classList.remove('show');
        }, 1500);
    },
    
    completeLevel() {
        this.stopTimer();
        
        const levelTime = Math.floor((Date.now() - this.levelStartTime) / 1000);
        const timeBonus = Math.max(0, (60 - levelTime) * 10);
        const streakBonus = this.streak * 50;
        const levelPoints = 500 + timeBonus + streakBonus;
        
        this.score += levelPoints;
        this.totalTime += levelTime;
        
        this.showLevelCompleteModal(levelPoints, levelTime, timeBonus, streakBonus);
    },
    
    showLevelCompleteModal(points, time, timeBonus, streakBonus) {
        document.getElementById('modal-title').textContent = `¡Nivel ${this.currentLevel} Completado! 🎉`;
        document.getElementById('level-points').textContent = points;
        document.getElementById('level-time').textContent = this.formatTime(time);
        document.getElementById('time-bonus').textContent = timeBonus;
        document.getElementById('streak-bonus').textContent = streakBonus;
        
        const modal = document.getElementById('level-complete-modal');
        modal.classList.add('show');
        
        // Animar estrellas
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, index) => {
            star.style.animation = 'none';
            setTimeout(() => {
                star.style.animation = `starPop 0.5s ease-out forwards ${index * 0.2}s`;
            }, 10);
        });
    },
    
    closeModal() {
        document.getElementById('level-complete-modal').classList.remove('show');
        
        if (this.currentLevel < this.totalLevels) {
            document.getElementById('next-level-btn').style.display = 'inline-block';
        } else {
            this.showVictoryModal();
        }
    },
    
    nextLevel() {
        this.currentLevel++;
        this.lives = this.maxLives; // Restaurar vidas al pasar de nivel
        document.getElementById('next-level-btn').style.display = 'none';
        this.updateUI();
        this.updateLivesDisplay();
        this.generateLevel();
        this.startTimer();
    },
    
    resetLevel() {
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.canFlip = true;
        this.generateLevel();
    },
    
    useHint() {
        if (this.hintsLeft <= 0) return;
        
        const cards = document.querySelectorAll('.memory-card:not(.matched)');
        const unflipped = Array.from(cards).filter(card => !card.classList.contains('flip'));
        
        if (unflipped.length >= 2) {
            // Buscar un par válido
            const pairs = {};
            unflipped.forEach(card => {
                const pairId = card.dataset.pairId;
                if (!pairs[pairId]) {
                    pairs[pairId] = [];
                }
                pairs[pairId].push(card);
            });
            
            // Encontrar un par completo
            for (let pairId in pairs) {
                if (pairs[pairId].length === 2) {
                    pairs[pairId].forEach(card => {
                        card.classList.add('flip');
                        setTimeout(() => {
                            card.classList.remove('flip');
                        }, 2000);
                    });
                    
                    this.hintsLeft--;
                    document.getElementById('hint-btn').textContent = `💡 Pista (${this.hintsLeft})`;
                    if (this.hintsLeft === 0) {
                        document.getElementById('hint-btn').disabled = true;
                    }
                    break;
                }
            }
        }
    },
    
    gameOver() {
        this.stopTimer();
        
        document.getElementById('final-level').textContent = this.currentLevel;
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('max-streak').textContent = this.maxStreak;
        
        document.getElementById('game-over-modal').classList.add('show');
    },
    
    showVictoryModal() {
        document.getElementById('victory-score').textContent = this.score;
        document.getElementById('total-time').textContent = this.formatTime(this.totalTime);
        document.getElementById('victory-streak').textContent = this.maxStreak;
        
        // Calcular calificación
        let rating = '⭐';
        if (this.score >= 15000) rating = '⭐⭐⭐';
        else if (this.score >= 10000) rating = '⭐⭐';
        
        document.getElementById('final-rating').textContent = rating;
        
        document.getElementById('victory-modal').classList.add('show');
    },
    
    restartGame() {
        // Cerrar modales
        document.getElementById('game-over-modal').classList.remove('show');
        document.getElementById('victory-modal').classList.remove('show');
        
        // Reiniciar variables
        this.currentLevel = 1;
        this.score = 0;
        this.streak = 0;
        this.maxStreak = 0;
        this.lives = this.maxLives;
        this.hintsLeft = 3;
        this.timer = 0;
        this.totalTime = 0;
        this.matchedPairs = 0;
        this.flippedCards = [];
        this.canFlip = true;
        
        // Actualizar UI
        document.getElementById('hint-btn').textContent = '💡 Pista (3)';
        document.getElementById('hint-btn').disabled = false;
        document.getElementById('next-level-btn').style.display = 'none';
        
        this.updateUI();
        this.updateLivesDisplay();
        this.generateLevel();
        this.startTimer();
    },
    
    startTimer() {
        this.timerInterval = setInterval(() => {
            this.timer++;
            document.getElementById('timer').textContent = this.formatTime(this.timer);
        }, 1000);
    },
    
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
    },
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    },
    
    updateUI() {
        document.getElementById('current-level').textContent = this.currentLevel;
        document.getElementById('level-display').textContent = this.currentLevel;
        document.getElementById('score').textContent = this.score;
        document.getElementById('streak').textContent = this.streak;
        document.getElementById('lives').textContent = this.lives;
        
        this.updateProgress();
    },
    
    // ... (el resto del código permanece igual)

    updateProgress() {
        const totalPairs = this.getTotalPairs();
        document.getElementById('pairs-found').textContent = `${this.matchedPairs}/${totalPairs} pares`;
        
        const progress = (this.currentLevel / this.totalLevels) * 100;
        document.getElementById('progress-fill').style.width = progress + '%';
    }
};

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    memoryGame.init();
});


        // Función para volver a actividades
        function goBack() {
            if (gameState.currentQuestion > 0 && gameState.currentQuestion < TOTAL_QUESTIONS) {
                if (confirm('¿Estás seguro? Perderás tu progreso actual.')) {
                    window.location.href = 'actividades.html';
                }
            } else {
                window.location.href = 'actividades.html';
            }
        }