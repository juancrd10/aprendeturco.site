/**
 * Juego de arrastrar números - Aprender números en turco
 * Versión mejorada con programación orientada a objetos
 */

class TurkishNumberGame {
    constructor() {
        this.currentRound = 0;
        this.gameCompleted = false;
        this.score = 0;
        this.totalAttempts = 0;
        this.currentModal = null;
        
        // Configuración del juego
        this.gameRounds = [
            {
                numbers: ['1', '2', '3', '4', '5'],
                words: ['bir', 'iki', 'üç', 'dört', 'beş'],
                title: 'Ronda 1: Números del 1 al 5',
                difficulty: 'easy'
            },
            {
                numbers: ['6', '7', '8', '9', '10'],
                words: ['altı', 'yedi', 'sekiz', 'dokuz', 'on'],
                title: 'Ronda 2: Números del 6 al 10',
                difficulty: 'easy'
            },
            {
                numbers: ['11', '12', '13', '14', '15'],
                words: ['on bir', 'on iki', 'on üç', 'on dört', 'on beş'],
                title: 'Ronda 3: Números del 11 al 15',
                difficulty: 'medium'
            },
            {
                numbers: ['16', '17', '18', '19', '20'],
                words: ['on altı', 'on yedi', 'on sekiz', 'on dokuz', 'yirmi'],
                title: 'Ronda 4: Números del 16 al 20',
                difficulty: 'medium'
            },
            {
                numbers: ['21', '25', '30', '40', '50'],
                words: ['yirmi bir', 'yirmi beş', 'otuz', 'kırk', 'elli'],
                title: 'Ronda 5: Números mayores',
                difficulty: 'hard'
            },
            {
                numbers: ['3', '7', '12', '16', '25'],
                words: ['üç', 'yedi', 'on iki', 'on altı', 'yirmi beş'],
                title: 'Ronda 6: Números mixtos',
                difficulty: 'medium'
            },
            {
                numbers: ['1', '8', '15', '30', '50'],
                words: ['bir', 'sekiz', 'on beş', 'otuz', 'elli'],
                title: 'Ronda 7: Desafío final',
                difficulty: 'hard'
            }
        ];

        // Mapeo completo de números a palabras en turco
        this.correctMatches = {
            '1': 'bir', '2': 'iki', '3': 'üç', '4': 'dört', '5': 'beş',
            '6': 'altı', '7': 'yedi', '8': 'sekiz', '9': 'dokuz', '10': 'on',
            '11': 'on bir', '12': 'on iki', '13': 'on üç', '14': 'on dört', '15': 'on beş',
            '16': 'on altı', '17': 'on yedi', '18': 'on sekiz', '19': 'on dokuz', '20': 'yirmi',
            '21': 'yirmi bir', '25': 'yirmi beş', '30': 'otuz', '40': 'kırk', '50': 'elli'
        };

        this.elements = {
            gameTitle: null,
            dragSource: null,
            dropTargets: null,
            resultDiv: null,
            prevBtn: null,
            nextBtn: null
        };

        this.init();
    }

    /**
     * Inicializa el juego
     */
    init() {
        this.cacheElements();
        this.loadRound(0);
        this.attachGlobalEventListeners();
    }

    /**
     * Cachea los elementos DOM para mejor rendimiento
     */
    cacheElements() {
        this.elements.gameTitle = document.querySelector('.mini-game h5');
        this.elements.dragSource = document.querySelector('.drag-source');
        this.elements.dropTargets = document.querySelector('.drop-targets');
        this.elements.resultDiv = document.getElementById('drag-result');
        this.elements.prevBtn = document.getElementById('prevBtn');
        this.elements.nextBtn = document.getElementById('nextBtn');
    }

    /**
     * Mezcla un array de forma aleatoria
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Carga una ronda específica
     */
    loadRound(roundIndex) {
        if (roundIndex >= this.gameRounds.length) {
            this.showGameComplete();
            return;
        }
        
        this.currentRound = roundIndex;
        const round = this.gameRounds[roundIndex];
        
        // Actualizar título con indicador de dificultad
        const difficultyEmoji = {
            'easy': '🟢',
            'medium': '🟡',
            'hard': '🔴'
        };
        
        this.elements.gameTitle.innerHTML = 
            `🎮 ${round.title} ${difficultyEmoji[round.difficulty]}`;
        
        // Limpiar contenedores
        this.clearContainers();
        
        // Crear elementos con animación
        this.createGameElements(round);
        
        // Actualizar interfaz
        this.updateProgress();
        this.updateButtons();
        
        // Añadir clase de animación
        this.addLoadAnimation();
    }

    /**
     * Limpia los contenedores del juego
     */
    clearContainers() {
        this.elements.dragSource.innerHTML = '';
        this.elements.dropTargets.innerHTML = '';
    }

    /**
     * Crea los elementos del juego (números y palabras)
     */
    createGameElements(round) {
        // Mezclar arrays para mayor dificultad
        const shuffledNumbers = this.shuffleArray(round.numbers);
        const shuffledWords = this.shuffleArray(round.words);
        
        // Crear números arrastrables
        shuffledNumbers.forEach((number, index) => {
            const numberDiv = this.createDraggableNumber(number, index);
            this.elements.dragSource.appendChild(numberDiv);
        });
        
        // Crear objetivos de soltar
        shuffledWords.forEach((word, index) => {
            const wordDiv = this.createDropTarget(word, index);
            this.elements.dropTargets.appendChild(wordDiv);
        });
        
        // Inicializar event listeners
        this.initializeDragAndDrop();
    }

    /**
     * Crea un elemento numérico arrastrable
     */
    createDraggableNumber(number, index) {
        const numberDiv = document.createElement('div');
        numberDiv.className = 'draggable-number';
        numberDiv.draggable = true;
        numberDiv.dataset.number = number;
        numberDiv.textContent = number;
        numberDiv.style.animationDelay = `${index * 0.1}s`;
        
        // Añadir tooltip con pronunciación
        const pronunciation = this.getPhoneticPronunciation(number);
        numberDiv.title = `Pronunciación: ${pronunciation}`;
        
        return numberDiv;
    }

    /**
     * Crea un objetivo de soltar
     */
    createDropTarget(word, index) {
        const wordDiv = document.createElement('div');
        wordDiv.className = 'drop-target';
        wordDiv.dataset.word = word;
        wordDiv.textContent = word;
        wordDiv.style.animationDelay = `${index * 0.1}s`;
        
        return wordDiv;
    }

    /**
     * Obtiene la pronunciación fonética aproximada
     */
    getPhoneticPronunciation(number) {
        const pronunciations = {
            '1': 'bir', '2': 'iki', '3': 'üch', '4': 'dört', '5': 'besh',
            '6': 'altí', '7': 'yedi', '8': 'sekiz', '9': 'dokuz', '10': 'on',
            '11': 'on bir', '12': 'on iki', '13': 'on üch', '14': 'on dört', '15': 'on besh',
            '16': 'on altí', '17': 'on yedi', '18': 'on sekiz', '19': 'on dokuz', '20': 'yirmi',
            '21': 'yirmi bir', '25': 'yirmi besh', '30': 'otuz', '40': 'kırk', '50': 'elli'
        };
        return pronunciations[number] || '';
    }

    /**
     * Añade animación de carga
     */
    addLoadAnimation() {
        this.elements.dragSource.style.opacity = '0';
        this.elements.dropTargets.style.opacity = '0';
        
        setTimeout(() => {
            this.elements.dragSource.style.opacity = '1';
            this.elements.dragSource.style.transition = 'opacity 0.5s ease';
        }, 100);
        
        setTimeout(() => {
            this.elements.dropTargets.style.opacity = '1';
            this.elements.dropTargets.style.transition = 'opacity 0.5s ease';
        }, 300);
    }

    /**
     * Inicializa los eventos de arrastrar y soltar
     */
    initializeDragAndDrop() {
        // Eventos para elementos arrastrables
        document.querySelectorAll('.draggable-number').forEach(item => {
            item.addEventListener('dragstart', (e) => this.handleDragStart(e));
            item.addEventListener('dragend', (e) => this.handleDragEnd(e));
        });

        // Eventos para zonas de soltar
        document.querySelectorAll('.drop-target').forEach(item => {
            item.addEventListener('dragover', (e) => this.handleDragOver(e));
            item.addEventListener('drop', (e) => this.handleDrop(e));
            item.addEventListener('dragenter', (e) => this.handleDragEnter(e));
            item.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        });
    }

    /**
     * Maneja el inicio del arrastre
     */
    handleDragStart(e) {
        e.dataTransfer.setData('text/plain', e.target.dataset.number);
        e.target.style.opacity = '0.5';
        e.target.classList.add('dragging');
    }

    /**
     * Maneja el final del arrastre
     */
    handleDragEnd(e) {
        e.target.style.opacity = '1';
        e.target.classList.remove('dragging');
    }

    /**
     * Permite el arrastre sobre el objetivo
     */
    handleDragOver(e) {
        e.preventDefault();
    }

    /**
     * Maneja cuando se entra en la zona de soltar
     */
    handleDragEnter(e) {
        e.preventDefault();
        if (!e.target.classList.contains('correct')) {
            e.target.classList.add('drag-over');
        }
    }

    /**
     * Maneja cuando se sale de la zona de soltar
     */
    handleDragLeave(e) {
        e.target.classList.remove('drag-over');
    }

    /**
     * Maneja el evento de soltar
     */
    handleDrop(e) {
        e.preventDefault();
        e.target.classList.remove('drag-over');
        
        // Si ya está correcto, no hacer nada
        if (e.target.classList.contains('correct')) {
            return;
        }
        
        const draggedNumber = e.dataTransfer.getData('text/plain');
        this.totalAttempts++;
        
        if (this.correctMatches[draggedNumber] === e.target.dataset.word) {
            this.handleCorrectMatch(e.target, draggedNumber);
        } else {
            this.handleIncorrectMatch(e.target);
        }
    }

    /**
     * Maneja una coincidencia correcta
     */
    handleCorrectMatch(target, draggedNumber) {
        target.classList.add('correct');
        target.innerHTML += ` ✓ ${draggedNumber}`;
        this.score++;
        
        // Ocultar el número arrastrado
        const draggedElement = document.querySelector(`[data-number="${draggedNumber}"]`);
        draggedElement.style.opacity = '0.3';
        draggedElement.draggable = false;
        draggedElement.classList.add('completed');
        
        // Efecto de éxito
        this.showSuccessEffect(target);
        
        // Verificar si todo está completado
        setTimeout(() => this.checkRoundCompletion(), 300);
    }

    /**
     * Maneja una coincidencia incorrecta
     */
    handleIncorrectMatch(target) {
        // Efecto de error mejorado
        target.style.background = '#ffebee';
        target.style.transform = 'shake 0.5s ease-in-out';
        target.classList.add('error');
        
        setTimeout(() => {
            target.style.background = '#ecf0f1';
            target.style.transform = '';
            target.classList.remove('error');
        }, 1000);
        
        // Vibración en dispositivos móviles
        if (navigator.vibrate) {
            navigator.vibrate(200);
        }
    }

    /**
     * Muestra efecto de éxito
     */
    showSuccessEffect(target) {
        target.style.transform = 'scale(1.1)';
        target.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            target.style.transform = 'scale(1)';
        }, 300);
    }

    /**
     * Verifica si la ronda está completa
     */
    checkRoundCompletion() {
        const correctElements = document.querySelectorAll('.drop-target.correct');
        const totalTargets = document.querySelectorAll('.drop-target').length;
        
        if (correctElements.length === totalTargets) {
            this.handleRoundComplete();
        }
    }

    /**
     * Maneja la finalización de una ronda
     */
    handleRoundComplete() {
        const accuracy = Math.round((this.score / this.totalAttempts) * 100);
        
        setTimeout(() => {
            if (this.currentRound < this.gameRounds.length - 1) {
                this.showRoundCompleteModal(accuracy);
            } else {
                this.showGameComplete();
            }
        }, 500);
    }

    /**
     * Muestra el modal de ronda completada
     */
    showRoundCompleteModal(accuracy) {
        // Crear overlay
        const overlay = document.createElement('div');
        overlay.className = 'round-complete-overlay';
        
        // Crear modal
        const modal = document.createElement('div');
        modal.className = 'round-complete-modal';
        
        // Contenido del modal
        modal.innerHTML = `
            <div class="modal-header">
                <h3>🎉 ¡Ronda Completada!</h3>
            </div>
            <div class="modal-body">
                <p>Has completado la <strong>Ronda ${this.currentRound + 1}</strong></p>
                <div class="accuracy-display">
                    <div class="accuracy-circle">
                        <span class="accuracy-number">${accuracy}%</span>
                        <span class="accuracy-label">Precisión</span>
                    </div>
                </div>
                <p>¿Quieres continuar a la siguiente ronda?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="turkishGame.closeRoundModal()">
                    ⏸️ Pausar
                </button>
                <button class="btn-primary" onclick="turkishGame.continueToNextRound()">
                    ➡️ Continuar
                </button>
            </div>
        `;
        
        // Añadir modal al overlay
        overlay.appendChild(modal);
        
        // Añadir al DOM
        document.body.appendChild(overlay);
        
        // Añadir clase para animación
        setTimeout(() => {
            overlay.classList.add('show');
        }, 10);
        
        // Guardar referencia
        this.currentModal = overlay;
    }

    /**
     * Cierra el modal de ronda completada
     */
    closeRoundModal() {
        if (this.currentModal) {
            this.currentModal.classList.remove('show');
            setTimeout(() => {
                if (this.currentModal && this.currentModal.parentNode) {
                    this.currentModal.parentNode.removeChild(this.currentModal);
                }
                this.currentModal = null;
            }, 300);
        }
    }

    /**
     * Continúa a la siguiente ronda
     */
    continueToNextRound() {
        this.closeRoundModal();
        setTimeout(() => {
            this.loadRound(this.currentRound + 1);
        }, 300);
    }

    /**
     * Actualiza el progreso del juego
     */
    updateProgress() {
        const accuracy = this.totalAttempts > 0 ? Math.round((this.score / this.totalAttempts) * 100) : 0;
        
        this.elements.resultDiv.innerHTML = `
            <div class="progress-info">
                <p><strong>Progreso:</strong> Ronda ${this.currentRound + 1} de ${this.gameRounds.length}</p>
                <p><strong>Precisión:</strong> ${accuracy}% (${this.score}/${this.totalAttempts})</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${((this.currentRound) / this.gameRounds.length) * 100}%"></div>
                </div>
            </div>
        `;
    }

    /**
     * Actualiza el estado de los botones
     */
    updateButtons() {
        if (this.elements.prevBtn && this.elements.nextBtn) {
            this.elements.prevBtn.disabled = this.currentRound === 0;
            this.elements.nextBtn.disabled = this.currentRound === this.gameRounds.length - 1;
        }
    }

    /**
     * Muestra la pantalla de juego completado
     */
    showGameComplete() {
        const finalAccuracy = Math.round((this.score / this.totalAttempts) * 100);
        
        this.elements.resultDiv.innerHTML = `
            <div class="completion-screen">
                <h4>🎉 ¡Felicidades!</h4>
                <p>Has completado todas las rondas del juego.</p>
                <p>¡Ahora conoces los números del 1 al 50 en turco!</p>
                <div class="final-stats">
                    <p><strong>Precisión final:</strong> ${finalAccuracy}%</p>
                    <p><strong>Total de intentos:</strong> ${this.totalAttempts}</p>
                    <p><strong>Respuestas correctas:</strong> ${this.score}</p>
                </div>
                <div class="completion-buttons">
                    <button onclick="turkishGame.restartGame()" class="restart-btn">
                        🔄 Jugar de nuevo
                    </button>
                    <button onclick="turkishGame.showCertificate()" class="certificate-btn">
                        🏆 Ver certificado
                    </button>
                </div>
            </div>
        `;
        
        this.gameCompleted = true;
    }

    /**
     * Muestra un certificado de finalización
     */
    showCertificate() {
        const accuracy = Math.round((this.score / this.totalAttempts) * 100);
        const grade = accuracy >= 90 ? 'Excelente' : accuracy >= 80 ? 'Muy Bien' : accuracy >= 70 ? 'Bien' : 'Necesita Práctica';
        
        // Crear overlay para el certificado
        const overlay = document.createElement('div');
        overlay.className = 'certificate-overlay';
        
        // Crear certificado
        const certificate = document.createElement('div');
        certificate.className = 'certificate-modal';
        certificate.innerHTML = `
            <div class="certificate-header">
                <h2>🏆 CERTIFICADO DE FINALIZACIÓN 🏆</h2>
            </div>
            <div class="certificate-body">
                <div class="certificate-content">
                    <h3>Juego de Números en Turco</h3>
                    <div class="certificate-stats">
                        <div class="stat-item">
                            <span class="stat-label">Calificación:</span>
                            <span class="stat-value grade-${grade.toLowerCase().replace(' ', '-')}">${grade}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Precisión:</span>
                            <span class="stat-value">${accuracy}%</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Rondas Completadas:</span>
                            <span class="stat-value">${this.gameRounds.length}</span>
                        </div>
                    </div>
                    <p class="certificate-message">¡Felicidades por tu dedicación al aprendizaje!</p>
                </div>
            </div>
            <div class="certificate-footer">
                <button class="btn-primary" onclick="turkishGame.closeCertificate()">
                    ✨ Cerrar
                </button>
            </div>
        `;
        
        overlay.appendChild(certificate);
        document.body.appendChild(overlay);
        
        setTimeout(() => {
            overlay.classList.add('show');
        }, 10);
        
        this.currentModal = overlay;
    }

    /**
     * Cierra el certificado
     */
    closeCertificate() {
        if (this.currentModal) {
            this.currentModal.classList.remove('show');
            setTimeout(() => {
                if (this.currentModal && this.currentModal.parentNode) {
                    this.currentModal.parentNode.removeChild(this.currentModal);
                }
                this.currentModal = null;
            }, 300);
        }
    }

    /**
     * Reinicia el juego completo
     */
    restartGame() {
        this.currentRound = 0;
        this.score = 0;
        this.totalAttempts = 0;
        this.gameCompleted = false;
        this.loadRound(0);
    }

    /**
     * Va a la ronda anterior
     */
    previousRound() {
        if (this.currentRound > 0) {
            this.loadRound(this.currentRound - 1);
        }
    }

    /**
     * Va a la siguiente ronda
     */
    nextRound() {
        if (this.currentRound < this.gameRounds.length - 1) {
            this.loadRound(this.currentRound + 1);
        }
    }

    /**
     * Reinicia la ronda actual
     */
    resetCurrentRound() {
        this.loadRound(this.currentRound);
    }

    /**
     * Adjunta event listeners globales
     */
    attachGlobalEventListeners() {
        // Atajos de teclado
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        this.previousRound();
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        this.nextRound();
                        break;
                    case 'r':
                        e.preventDefault();
                        this.resetCurrentRound();
                        break;
                }
            }
        });
    }
}

// Funciones globales para mantener compatibilidad
let turkishGame;

function previousRound() {
    turkishGame.previousRound();
}

function nextRound() {
    turkishGame.nextRound();
}

function resetDragGame() {
    turkishGame.resetCurrentRound();
}

// Inicializar el juego cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    turkishGame = new TurkishNumberGame();
});

// Fallback para window.onload si DOMContentLoaded no funciona
window.addEventListener('load', function() {
    if (!turkishGame) {
        turkishGame = new TurkishNumberGame();
    }
});