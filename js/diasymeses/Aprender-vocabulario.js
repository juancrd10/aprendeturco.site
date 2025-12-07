/**
 * Juego de completar series - Aprender vocabulario en turco
 * Sistema de rondas con puntuación y certificado
 */

class TurkishSeriesGame {
    constructor() {
        this.currentRound = 0;
        this.gameCompleted = false;
        this.score = 0;
        this.totalAttempts = 0;
        this.currentModal = null;
        this.roundScore = 0;
        this.roundTotal = 0;
        
        // Configuración de rondas del juego
        this.gameRounds = [
            {
                title: 'Ronda 1: Días de la semana',
                difficulty: 'easy',
                series: [
                    {
                        id: 'day-series-1',
                        text: 'Pazartesi, <input type="text" id="day-series-1" >, Çarşamba',
                        answer: 'salı',
                        hint: 'Martes en turco'
                    },
                    {
                        id: 'day-series-2',
                        text: 'Çarşamba, <input type="text" id="day-series-2" >, Cuma',
                        answer: 'perşembe',
                        hint: 'Jueves en turco'
                    },
                    {
                        id: 'day-series-3',
                        text: 'Cumartesi, <input type="text" id="day-series-3" >, Pazartesi',
                        answer: 'pazar',
                        hint: 'Domingo en turco'
                    }
                ]
            },
            {
                title: 'Ronda 2: Meses del año',
                difficulty: 'medium',
                series: [
                    {
                        id: 'month-series-1',
                        text: 'Ocak, <input type="text" id="month-series-1" >, Mart',
                        answer: 'şubat',
                        hint: 'Febrero en turco'
                    },
                    {
                        id: 'month-series-2',
                        text: 'Nisan, <input type="text" id="month-series-2" >, Haziran',
                        answer: 'mayıs',
                        hint: 'Mayo en turco'
                    },
                    {
                        id: 'month-series-3',
                        text: 'Temmuz, Ağustos, <input type="text" id="month-series-3" >',
                        answer: 'eylül',
                        hint: 'Septiembre en turco'
                    }
                ]
            },
            {
                title: 'Ronda 3: Fin de Semana',
                difficulty: 'medium',
                series: [
                    {
                        id: 'season-series-1',
                        text: 'cuma, <input type="text" id="season-series-1" >, pazar',
                        answer: 'cumartesi',
                        hint: 'dia del fin de semana'
                    },
                    {
                        id: 'weather-series-1',
                        text: 'cumartesi, <input type="text" id="weather-series-1" >, pazartesi',
                        answer: 'pazar',
                        hint: 'ultimo dia del fin de semana'
                    },
                    {
                        id: 'time-series-1',
                        text: 'perşembe, <input type="text" id="time-series-1" >, cumartesi',
                        answer: 'cuma',
                        hint: 'un dia antes del fin de semana'
                    }
                ]
            },
        ];

        this.elements = {
            gameTitle: null,
            seriesContainer: null,
            resultDiv: null,
            prevBtn: null,
            nextBtn: null,
            checkBtn: null
        };

        this.init();
    }

    /**
     * Inicializa el juego
     */
    init() {
        this.cacheElements();
        this.loadRound(0);
        this.attachEventListeners();
    }

    /**
     * Cachea los elementos DOM
     */
    cacheElements() {
        this.elements.gameTitle = document.querySelector('.activity h5');
        this.elements.seriesContainer = document.querySelector('.activity p');
        this.elements.resultDiv = document.getElementById('series-result');
        this.elements.checkBtn = document.querySelector('.activity button');
        
        // Crear botones de navegación si no existen
        this.createNavigationButtons();
    }

    /**
     * Crea los botones de navegación
     */
    createNavigationButtons() {
        const activity = document.querySelector('.activity');
        
        // Crear contenedor de navegación
        const navContainer = document.createElement('div');
        navContainer.className = 'series-navigation';
        navContainer.style.textAlign = 'center';
        navContainer.style.margin = '15px 0';
        
        // Botón anterior
        const prevBtn = document.createElement('button');
        prevBtn.id = 'prevSeriesBtn';
        prevBtn.innerHTML = '← Ronda Anterior';
        prevBtn.onclick = () => this.previousRound();
        
        // Botón reiniciar
        const resetBtn = document.createElement('button');
        resetBtn.innerHTML = '🔄 Reiniciar';
        resetBtn.onclick = () => this.resetCurrentRound();
        
        // Botón siguiente
        const nextBtn = document.createElement('button');
        nextBtn.id = 'nextSeriesBtn';
        nextBtn.innerHTML = 'Ronda Siguiente →';
        nextBtn.onclick = () => this.nextRound();
        
        navContainer.appendChild(prevBtn);
        navContainer.appendChild(resetBtn);
        navContainer.appendChild(nextBtn);
        
        // Insertar antes del resultado
        activity.insertBefore(navContainer, this.elements.resultDiv);
        
        this.elements.prevBtn = prevBtn;
        this.elements.nextBtn = nextBtn;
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
        
        // Resetear puntuación de la ronda
        this.roundScore = 0;
        this.roundTotal = round.series.length;
        
        // Actualizar título
        const difficultyEmoji = {
            'easy': '🟢',
            'medium': '🟡',
            'hard': '🔴'
        };
        
        this.elements.gameTitle.innerHTML = 
            `${round.title} ${difficultyEmoji[round.difficulty]}`;
        
        // Crear contenido de la serie
        this.createSeriesContent(round);
        
        // Actualizar interfaz
        this.updateProgress();
        this.updateButtons();
        this.clearResults();
        
        // Cambiar función del botón verificar
        this.elements.checkBtn.onclick = () => this.checkCurrentRound();
    }

    /**
     * Crea el contenido de las series
     */
    createSeriesContent(round) {
        const container = this.elements.seriesContainer;
        container.innerHTML = '';
        
        round.series.forEach((serie, index) => {
            const serieDiv = document.createElement('div');
            serieDiv.className = 'serie-item';
            serieDiv.style.margin = '15px 0';
            serieDiv.style.padding = '10px';
            serieDiv.style.border = '1px solid #e0e0e0';
            serieDiv.style.borderRadius = '8px';
            serieDiv.style.backgroundColor = '#f9f9f9';
            
            // Añadir número de serie
            const serieNumber = document.createElement('div');
            serieNumber.innerHTML = `<strong>Serie ${index + 1}:</strong>`;
            serieNumber.style.marginBottom = '8px';
            serieNumber.style.color = '#2c3e50';
            
            // Añadir el contenido de la serie
            const serieContent = document.createElement('div');
            serieContent.innerHTML = serie.text;
            
            // Añadir botón de pista
            const hintBtn = document.createElement('button');
            hintBtn.innerHTML = '💡 Pista';
            hintBtn.className = 'hint-btn';
            hintBtn.style.marginTop = '8px';
            hintBtn.style.fontSize = '0.8em';
            hintBtn.style.padding = '4px 8px';
            hintBtn.onclick = () => this.showHint(serie.hint, hintBtn);
            
            serieDiv.appendChild(serieNumber);
            serieDiv.appendChild(serieContent);
            serieDiv.appendChild(hintBtn);
            
            container.appendChild(serieDiv);
        });
    }

    /**
     * Muestra una pista
     */
    showHint(hint, button) {
        const hintDiv = document.createElement('div');
        hintDiv.className = 'hint-message';
        hintDiv.innerHTML = `💡 ${hint}`;
        hintDiv.style.background = '#fff3cd';
        hintDiv.style.color = '#856404';
        hintDiv.style.padding = '8px';
        hintDiv.style.borderRadius = '4px';
        hintDiv.style.marginTop = '5px';
        hintDiv.style.fontSize = '0.9em';
        
        // Remover pista anterior si existe
        const existingHint = button.parentNode.querySelector('.hint-message');
        if (existingHint) {
            existingHint.remove();
        } else {
            button.parentNode.appendChild(hintDiv);
            // Ocultar después de 5 segundos
            setTimeout(() => {
                if (hintDiv.parentNode) {
                    hintDiv.remove();
                }
            }, 5000);
        }
    }

    /**
     * Verifica la ronda actual
     */
    checkCurrentRound() {
        const round = this.gameRounds[this.currentRound];
        let correct = 0;
        const results = [];
        
        round.series.forEach((serie, index) => {
            const input = document.getElementById(serie.id);
            const userAnswer = input.value.toLowerCase().trim();
            const correctAnswer = serie.answer.toLowerCase();
            
            this.totalAttempts++;
            
            if (userAnswer === correctAnswer) {
                correct++;
                this.score++;
                input.style.borderColor = '#27ae60';
                input.style.backgroundColor = '#d5f4e6';
                results.push({
                    index: index + 1,
                    correct: true,
                    userAnswer,
                    correctAnswer
                });
            } else {
                input.style.borderColor = '#e74c3c';
                input.style.backgroundColor = '#ffebee';
                results.push({
                    index: index + 1,
                    correct: false,
                    userAnswer,
                    correctAnswer
                });
            }
        });
        
        this.roundScore = correct;
        this.showRoundResults(results);
        
        // Si completó perfectamente la ronda
        if (correct === round.series.length) {
            setTimeout(() => {
                if (this.currentRound < this.gameRounds.length - 1) {
                    this.showRoundCompleteModal();
                } else {
                    this.showGameComplete();
                }
            }, 2000);
        }
    }

    /**
     * Muestra los resultados de la ronda
     */
    showRoundResults(results) {
        const accuracy = Math.round((this.roundScore / this.roundTotal) * 100);
        
        let resultHTML = `
            <div class="round-results">
                <h4>Resultados de la ronda:</h4>
                <div class="accuracy-bar">
                    <div class="accuracy-fill" style="width: ${accuracy}%; background: ${accuracy >= 70 ? '#27ae60' : accuracy >= 50 ? '#f39c12' : '#e74c3c'}"></div>
                </div>
                <p><strong>Precisión:</strong> ${accuracy}% (${this.roundScore}/${this.roundTotal})</p>
        `;
        
        if (this.roundScore === this.roundTotal) {
            resultHTML += `<div class="success-message">🎉 ¡Perfecto! Todas las respuestas son correctas.</div>`;
        } else {
            resultHTML += '<div class="review-section"><h5>Revisión:</h5><ul>';
            results.forEach(result => {
                if (!result.correct) {
                    resultHTML += `
                        <li>Serie ${result.index}: 
                            <span class="incorrect">❌ "${result.userAnswer}"</span> → 
                            <span class="correct">✓ "${result.correctAnswer}"</span>
                        </li>
                    `;
                }
            });
            resultHTML += '</ul></div>';
        }
        
        resultHTML += '</div>';
        this.elements.resultDiv.innerHTML = resultHTML;
    }

    /**
     * Muestra el modal de ronda completada
     */
    showRoundCompleteModal() {
        const accuracy = Math.round((this.roundScore / this.roundTotal) * 100);
        
        const overlay = document.createElement('div');
        overlay.className = 'round-complete-overlay';
        
        const modal = document.createElement('div');
        modal.className = 'round-complete-modal';
        
        modal.innerHTML = `
            <div class="modal-header">
                <h3>🎉 ¡Ronda Completada Perfectamente!</h3>
            </div>
            <div class="modal-body">
                <p>Has completado la <strong>${this.gameRounds[this.currentRound].title}</strong></p>
                <div class="accuracy-display">
                    <div class="accuracy-circle">
                        <span class="accuracy-number">${accuracy}%</span>
                        <span class="accuracy-label">Precisión</span>
                    </div>
                </div>
                <div class="round-stats">
                    <p>✅ Respuestas correctas: ${this.roundScore}/${this.roundTotal}</p>
                    <p>🎯 Progreso general: ${Math.round((this.score / this.totalAttempts) * 100)}%</p>
                </div>
                <p>¿Quieres continuar a la siguiente ronda?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="seriesGame.closeRoundModal()">
                    ⏸️ Pausar
                </button>
                <button class="btn-primary" onclick="seriesGame.continueToNextRound()">
                    ➡️ Continuar
                </button>
            </div>
        `;
        
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        
        setTimeout(() => {
            overlay.classList.add('show');
        }, 10);
        
        this.currentModal = overlay;
    }

    /**
     * Actualiza el progreso del juego
     */
    updateProgress() {
        const overallAccuracy = this.totalAttempts > 0 ? Math.round((this.score / this.totalAttempts) * 100) : 0;
        
        // Crear o actualizar el indicador de progreso
        let progressDiv = document.querySelector('.series-progress');
        if (!progressDiv) {
            progressDiv = document.createElement('div');
            progressDiv.className = 'series-progress';
            this.elements.resultDiv.parentNode.insertBefore(progressDiv, this.elements.resultDiv);
        }
        
        progressDiv.innerHTML = `
            <div class="progress-info">
                <p><strong>Progreso:</strong> Ronda ${this.currentRound + 1} de ${this.gameRounds.length}</p>
                <p><strong>Precisión general:</strong> ${overallAccuracy}% (${this.score}/${this.totalAttempts})</p>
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
     * Limpia los resultados
     */
    clearResults() {
        this.elements.resultDiv.innerHTML = '';
        
        // Limpiar estilos de inputs anteriores
        document.querySelectorAll('input[type="text"]').forEach(input => {
            input.style.borderColor = '';
            input.style.backgroundColor = '';
            input.value = '';
        });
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
     * Muestra la pantalla de juego completado
     */
    showGameComplete() {
        const finalAccuracy = Math.round((this.score / this.totalAttempts) * 100);
        
        this.elements.resultDiv.innerHTML = `
            <div class="completion-screen">
                <h4>🎉 ¡Felicidades!</h4>
                <p>Has completado todas las rondas del juego de series.</p>
                <p>¡Ahora dominas mejor el vocabulario turco!</p>
                <div class="final-stats">
                    <p><strong>Precisión final:</strong> ${finalAccuracy}%</p>
                    <p><strong>Total de respuestas:</strong> ${this.totalAttempts}</p>
                    <p><strong>Respuestas correctas:</strong> ${this.score}</p>
                    <p><strong>Rondas completadas:</strong> ${this.gameRounds.length}</p>
                </div>
                <div class="completion-buttons">
                    <button onclick="seriesGame.restartGame()" class="restart-btn">
                        🔄 Jugar de nuevo
                    </button>
                    <button onclick="seriesGame.showCertificate()" class="certificate-btn">
                        🏆 Ver certificado
                    </button>
                </div>
            </div>
        `;
        
        this.gameCompleted = true;
    }

    /**
     * Muestra el certificado
     */
    showCertificate() {
        const accuracy = Math.round((this.score / this.totalAttempts) * 100);
        const grade = accuracy >= 90 ? 'Excelente' : accuracy >= 80 ? 'Muy Bien' : accuracy >= 70 ? 'Bien' : 'Necesita Práctica';
        
        const overlay = document.createElement('div');
        overlay.className = 'certificate-overlay';
        
        const certificate = document.createElement('div');
        certificate.className = 'certificate-modal';
        certificate.innerHTML = `
            <div class="certificate-header">
                <h2>🏆 CERTIFICADO DE FINALIZACIÓN 🏆</h2>
            </div>
            <div class="certificate-body">
                <div class="certificate-content">
                    <h3>Juego de Series en Turco</h3>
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
                        <div class="stat-item">
                            <span class="stat-label">Vocabulario Aprendido:</span>
                            <span class="stat-value">${this.score} palabras</span>
                        </div>
                    </div>
                    <p class="certificate-message">¡Excelente progreso en tu aprendizaje del turco!</p>
                </div>
            </div>
            <div class="certificate-footer">
                <button class="btn-primary" onclick="seriesGame.closeCertificate()">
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
     * Adjunta event listeners
     */
    attachEventListeners() {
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
                    case 'Enter':
                        e.preventDefault();
                        this.checkCurrentRound();
                        break;
                }
            }
        });

        // Enter en inputs
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target.type === 'text') {
                this.checkCurrentRound();
            }
        });
    }
}

// Variable global para mantener compatibilidad
let seriesGame;

// Función global para mantener compatibilidad con HTML existente
function checkSeries() {
    if (seriesGame) {
        seriesGame.checkCurrentRound();
    }
}

// Inicializar el juego cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    seriesGame = new TurkishSeriesGame();
});

// Fallback para window.onload
window.addEventListener('load', function() {
    if (!seriesGame) {
        seriesGame = new TurkishSeriesGame();
    }
});