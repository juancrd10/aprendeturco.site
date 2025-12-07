// Sistema de juego de emparejamiento mejorado
const matchingGame = {
    currentRound: 1,
    totalRounds: 5,
    score: 0,
    lives: 3,
    currentPairs: {},
    selectedWord: null,
    selectedTranslation: null,
    usedWords: [], // Palabras ya utilizadas en el juego
    roundComplete: false,
    
    allPairs: {
        'hastane': 'hospital',
        'para': 'dinero',
        'yakın': 'cerca',
        'eczane': 'farmacia',
        'okul': 'escuela',
        'ev': 'casa',
        'araba': 'coche',
        'telefon': 'teléfono',
        'kitap': 'libro',
        'su': 'agua',
        'yemek': 'comida',
        'kahve': 'café',
        'çay': 'té',
        'ekmek': 'pan',
        'peynir': 'queso',
        'market': 'supermercado',
        'otobüs': 'autobús',
        'tren': 'tren',
        'havalimanı': 'aeropuerto',
        'restoran': 'restaurante',
        'otel': 'hotel',
        'şehir': 'ciudad',
        'deniz': 'mar',
        'güneş': 'sol',
        'ay': 'luna'
    },
    
    init() {
        this.currentRound = 1;
        this.score = 0;
        this.lives = 3;
        this.usedWords = [];
        this.roundComplete = false;
        this.updateUI();
        this.startNewRound();
        this.hideNextButton();
    },
    
    startNewRound() {
        this.roundComplete = false;
        this.hideNextButton();
        
        // Obtener palabras disponibles (no usadas)
        const availableWords = Object.keys(this.allPairs).filter(
            word => !this.usedWords.includes(word)
        );
        
        // Si no hay suficientes palabras disponibles, reiniciar el pool
        if (availableWords.length < 3) {
            this.usedWords = [];
            availableWords.length = 0;
            availableWords.push(...Object.keys(this.allPairs));
        }
        
        // Seleccionar 3 pares aleatorios de palabras no usadas
        const selectedWords = [];
        const tempAvailable = [...availableWords];
        
        while (selectedWords.length < 3 && tempAvailable.length > 0) {
            const randomIndex = Math.floor(Math.random() * tempAvailable.length);
            const randomWord = tempAvailable[randomIndex];
            selectedWords.push(randomWord);
            tempAvailable.splice(randomIndex, 1);
        }
        
        // Marcar estas palabras como usadas
        this.usedWords.push(...selectedWords);
        
        // Crear objeto de pares para esta ronda
        this.currentPairs = {};
        selectedWords.forEach(word => {
            this.currentPairs[word] = this.allPairs[word];
        });
        
        this.renderPairs();
        this.selectedWord = null;
        this.selectedTranslation = null;
        
        document.getElementById('matching-result').innerHTML = 
            '<div class="result info">Selecciona una palabra en turco y luego su traducción en español.</div>';
    },
    
    renderPairs() {
        const wordColumn = document.getElementById('word-column');
        const translationColumn = document.getElementById('translation-column');
        
        // Limpiar columnas
        wordColumn.innerHTML = '';
        translationColumn.innerHTML = '';
        
        // Crear arrays
        const words = Object.keys(this.currentPairs);
        const translations = Object.values(this.currentPairs);
        
        // Mezclar palabras turcas
        for (let i = words.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [words[i], words[j]] = [words[j], words[i]];
        }
        
        // Mezclar traducciones
        for (let i = translations.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [translations[i], translations[j]] = [translations[j], translations[i]];
        }
        
        // Renderizar palabras turcas
        words.forEach(word => {
            const div = document.createElement('div');
            div.className = 'match-word';
            div.dataset.word = word;
            div.textContent = word;
            div.addEventListener('click', () => this.selectWord(div));
            wordColumn.appendChild(div);
        });
        
        // Renderizar traducciones
        translations.forEach(translation => {
            const div = document.createElement('div');
            div.className = 'match-translation';
            div.dataset.translation = translation;
            div.textContent = translation;
            div.addEventListener('click', () => this.selectTranslation(div));
            translationColumn.appendChild(div);
        });
    },
    
    selectWord(element) {
        if (element.classList.contains('matched') || this.roundComplete) return;
        
        // Deseleccionar palabra anterior
        if (this.selectedWord && this.selectedWord !== element) {
            this.selectedWord.classList.remove('selected');
        }
        
        // Toggle selección
        if (this.selectedWord === element) {
            element.classList.remove('selected');
            this.selectedWord = null;
        } else {
            this.selectedWord = element;
            element.classList.add('selected');
            
            // Si hay traducción seleccionada, verificar match
            if (this.selectedTranslation) {
                this.checkMatch();
            }
        }
    },
    
    selectTranslation(element) {
        if (element.classList.contains('matched') || this.roundComplete) return;
        
        // Deseleccionar traducción anterior
        if (this.selectedTranslation && this.selectedTranslation !== element) {
            this.selectedTranslation.classList.remove('selected');
        }
        
        // Toggle selección
        if (this.selectedTranslation === element) {
            element.classList.remove('selected');
            this.selectedTranslation = null;
        } else {
            this.selectedTranslation = element;
            element.classList.add('selected');
            
            // Si hay palabra seleccionada, verificar match
            if (this.selectedWord) {
                this.checkMatch();
            }
        }
    },
    
    checkMatch() {
        const word = this.selectedWord.dataset.word;
        const translation = this.selectedTranslation.dataset.translation;
        
        setTimeout(() => {
            if (this.currentPairs[word] === translation) {
                // Match correcto
                this.selectedWord.classList.remove('selected');
                this.selectedTranslation.classList.remove('selected');
                this.selectedWord.classList.add('matched');
                this.selectedTranslation.classList.add('matched');
                
                this.score += 10;
                this.updateUI();
                
                document.getElementById('matching-result').innerHTML = 
                    '<div class="result correct">¡Correcto! +10 puntos</div>';
                
                // Verificar si completó la ronda
                const matchedCount = document.querySelectorAll('.match-word.matched').length;
                if (matchedCount === 3) {
                    this.completeRound();
                }
            } else {
                // Match incorrecto
                this.selectedWord.classList.remove('selected');
                this.selectedTranslation.classList.remove('selected');
                
                this.lives--;
                this.updateUI();
                
                document.getElementById('matching-result').innerHTML = 
                    '<div class="result incorrect">Incorrecto. -1 vida</div>';
                
                if (this.lives === 0) {
                    this.gameOver();
                }
            }
            
            this.selectedWord = null;
            this.selectedTranslation = null;
        }, 300);
    },
    
    completeRound() {
        this.roundComplete = true;
        this.score += 20; // Bonus por completar ronda
        this.updateUI();
        
        if (this.currentRound < this.totalRounds) {
            document.getElementById('matching-result').innerHTML = 
                '<div class="result correct">¡Ronda completada! +20 puntos de bonus. Presiona "Siguiente Ronda" para continuar.</div>';
            this.showNextButton();
        } else {
            this.gameWon();
        }
    },
    
    nextRound() {
        if (!this.roundComplete) return;
        
        this.currentRound++;
        this.updateUI();
        this.startNewRound();
    },
    
    showNextButton() {
        const btn = document.getElementById('next-round-btn');
        btn.style.display = 'inline-block';
        btn.style.animation = 'pulse 1s ease-in-out infinite';
    },
    
    hideNextButton() {
        const btn = document.getElementById('next-round-btn');
        btn.style.display = 'none';
        btn.style.animation = 'none';
    },
    
    gameWon() {
        this.roundComplete = true;
        const finalScore = this.score + (this.lives * 50); // Bonus por vidas restantes
        
        document.getElementById('matching-result').innerHTML = 
            `<div class="result correct">
                <h3>¡JUEGO COMPLETADO! 🎉</h3>
                <p style="font-size: 1.2rem; margin: 1rem 0;">Puntuación base: ${this.score} puntos</p>
                <p style="font-size: 1.2rem; margin: 1rem 0;">Bonus por vidas (${this.lives} × 50): ${this.lives * 50} puntos</p>
                <p style="font-size: 1.4rem; font-weight: bold; color: #27ae60; margin: 1rem 0;">TOTAL: ${finalScore} puntos</p>
                <p style="margin-top: 1rem;">¡Excelente trabajo aprendiendo vocabulario turco!</p>
            </div>`;
        
        this.hideNextButton();
        
        // Deshabilitar interacción
        document.querySelectorAll('.match-word, .match-translation').forEach(el => {
            el.style.pointerEvents = 'none';
            el.style.opacity = '0.7';
        });
    },
    
    gameOver() {
        this.roundComplete = true;
        
        document.getElementById('matching-result').innerHTML = 
            `<div class="result incorrect">
                <h3>JUEGO TERMINADO 💔</h3>
                <p style="font-size: 1.2rem; margin: 1rem 0;">Puntuación final: ${this.score} puntos</p>
                <p style="margin: 1rem 0;">Llegaste a la ronda ${this.currentRound} de ${this.totalRounds}</p>
                <p style="margin-top: 1rem;">¡Inténtalo de nuevo para mejorar tu puntuación!</p>
            </div>`;
        
        this.hideNextButton();
        
        // Deshabilitar interacción
        document.querySelectorAll('.match-word, .match-translation').forEach(el => {
            el.style.pointerEvents = 'none';
            el.style.opacity = '0.7';
        });
    },
    
    updateUI() {
        document.getElementById('current-round').textContent = this.currentRound;
        document.getElementById('total-rounds').textContent = this.totalRounds;
        document.getElementById('score').textContent = this.score;
        
        // Actualizar vidas
        const hearts = '❤️'.repeat(this.lives) + '🖤'.repeat(3 - this.lives);
        document.getElementById('lives').textContent = hearts;
        
        // Actualizar barra de progreso
        const progress = (this.currentRound / this.totalRounds) * 100;
        document.getElementById('round-progress').style.width = progress + '%';
    }
};

// Funciones globales
function resetMatchingGame() {
    matchingGame.init();
}

function checkMatching() {
    // Esta función ya no se usa, pero la mantenemos por compatibilidad
    console.log('Función obsoleta - el juego ahora verifica automáticamente');
}

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (document.getElementById('word-column')) {
            matchingGame.init();
        }
    }, 100);
});