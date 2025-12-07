// Configuración y constantes
const TOTAL_QUESTIONS = 20;
const POINTS_BASE = 10;
const POINTS_STREAK_BONUS = 2;
const OPTIONS_COUNT = 8;

const turkishAlphabet = [
    'a', 'b', 'c', 'ç', 'd', 'e', 'f', 'g', 'ğ', 'h', 
    'ı', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'ö', 'p', 
    'r', 's', 'ş', 't', 'u', 'ü', 'v', 'y', 'z'
];

// Estado del juego
const gameState = {
    currentQuestion: 0,
    score: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    streak: 0,
    maxStreak: 0,
    currentLetter: '',
    answered: false,
    usedLetters: [],
    audioPlayed: false,
    audioError: false
};

// Elementos del DOM
const elements = {
    audioElement: document.getElementById('audio-element'),
    audioIcon: document.getElementById('audio-icon'),
    playBtn: document.getElementById('play-btn'),
    playBtnText: document.getElementById('play-btn-text'),
    optionsGrid: document.getElementById('options-grid'),
    nextBtn: document.getElementById('next-btn'),
    skipBtn: document.getElementById('skip-btn'),
    questionHint: document.getElementById('question-hint'),
    currentQuestionDisplay: document.getElementById('current-question'),
    scoreDisplay: document.getElementById('score'),
    correctDisplay: document.getElementById('correct'),
    streakDisplay: document.getElementById('streak'),
    progressText: document.getElementById('progress-text'),
    progressFill: document.getElementById('progress-fill'),
    resultsModal: document.getElementById('results-modal'),
    finalScore: document.getElementById('final-score'),
    finalCorrect: document.getElementById('final-correct'),
    finalIncorrect: document.getElementById('final-incorrect'),
    finalAccuracy: document.getElementById('final-accuracy'),
    performanceRating: document.getElementById('performance-rating'),
    restartBtn: document.getElementById('restart-btn'),
    replayInfo: document.getElementById('replay-info')
};

// Inicializar juego
function initGame() {
    Object.assign(gameState, {
        currentQuestion: 0,
        score: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        streak: 0,
        maxStreak: 0,
        answered: false,
        usedLetters: [],
        audioPlayed: false,
        audioError: false
    });
    
    updateDisplay();
    generateQuestion();
}

// Generar nueva pregunta
function generateQuestion() {
    gameState.answered = false;
    gameState.audioPlayed = false;
    gameState.audioError = false;
    elements.nextBtn.disabled = true;
    elements.skipBtn.disabled = false;
    elements.playBtn.disabled = false;
    
    // Resetear hint
    elements.questionHint.textContent = 'Escucha atentamente y selecciona la letra';
    elements.questionHint.style.color = 'var(--gray)';
    elements.questionHint.classList.remove('show-feedback');
    
    // Seleccionar letra aleatoria no usada
    let availableLetters = turkishAlphabet.filter(l => !gameState.usedLetters.includes(l));
    if (availableLetters.length === 0) {
        gameState.usedLetters = [];
        availableLetters = [...turkishAlphabet];
    }
    
    gameState.currentLetter = availableLetters[Math.floor(Math.random() * availableLetters.length)];
    gameState.usedLetters.push(gameState.currentLetter);
    
    // Generar opciones
    const options = generateOptions(gameState.currentLetter);
    renderOptions(options);
    
    // Configurar audio - PROBAR DIFERENTES RUTAS
    tryLoadAudio();
}

// Función para intentar cargar el audio con diferentes rutas
function tryLoadAudio() {
    const letter = gameState.currentLetter;
    let attemptIndex = 0;
    
    // Lista de rutas a probar en orden
    const pathsToTry = [
        `audios/${letter}.mp3`,
        `audios/${letter}.MP3`,
        `./audios/${letter}.mp3`,
        `./audios/${letter}.MP3`,
        `../audios/${letter}.mp3`,
        `../audios/${letter}.MP3`
    ];
    
    console.log('Buscando audio para letra:', letter);
    console.log('Rutas a probar:', pathsToTry);
    
    function tryNextPath() {
        if (attemptIndex >= pathsToTry.length) {
            // No se encontró en ninguna ruta
            console.error('Audio no encontrado en ninguna ruta para:', letter);
            gameState.audioError = true;
            elements.playBtn.disabled = true;
            elements.playBtnText.textContent = 'Audio no disponible';
            return;
        }
        
        const currentPath = pathsToTry[attemptIndex];
        console.log(`Intentando ruta ${attemptIndex + 1}/${pathsToTry.length}: ${currentPath}`);
        
        elements.audioElement.src = currentPath;
        
        // Usar evento loadeddata para confirmar que se cargó
        const loadHandler = () => {
            console.log('Audio cargado exitosamente:', currentPath);
            elements.playBtnText.textContent = 'Reproducir';
            elements.audioIcon.classList.remove('playing');
            
            // Auto-reproducir
            setTimeout(() => {
                if (!gameState.answered && !gameState.audioError) {
                    playAudio();
                }
            }, 800);
            
            // Limpiar listeners
            elements.audioElement.removeEventListener('loadeddata', loadHandler);
            elements.audioElement.removeEventListener('error', errorHandler);
        };
        
        const errorHandler = () => {
            console.log('Fallo en ruta:', currentPath);
            attemptIndex++;
            
            // Limpiar listeners
            elements.audioElement.removeEventListener('loadeddata', loadHandler);
            elements.audioElement.removeEventListener('error', errorHandler);
            
            // Intentar siguiente ruta
            tryNextPath();
        };
        
        elements.audioElement.addEventListener('loadeddata', loadHandler, { once: true });
        elements.audioElement.addEventListener('error', errorHandler, { once: true });
    }
    
    // Iniciar intentos
    tryNextPath();
}

// Generar opciones aleatorias
function generateOptions(correctLetter) {
    const options = [correctLetter];
    const availableLetters = turkishAlphabet.filter(l => l !== correctLetter);
    
    while (options.length < OPTIONS_COUNT) {
        const randomIndex = Math.floor(Math.random() * availableLetters.length);
        const randomLetter = availableLetters[randomIndex];
        
        if (!options.includes(randomLetter)) {
            options.push(randomLetter);
        }
    }
    
    // Mezclar opciones
    return options.sort(() => Math.random() - 0.5);
}

// Renderizar opciones
function renderOptions(options) {
    elements.optionsGrid.innerHTML = '';
    
    options.forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = letter.toUpperCase();
        btn.dataset.letter = letter;
        btn.addEventListener('click', () => handleAnswer(letter, btn));
        elements.optionsGrid.appendChild(btn);
    });
}

// Reproducir audio
function playAudio() {
    if (gameState.answered || gameState.audioError) return;
    
    elements.audioElement.currentTime = 0;
    elements.playBtn.disabled = true;
    elements.audioIcon.classList.add('playing');
    elements.playBtnText.textContent = 'Reproduciendo...';
    
    elements.audioElement.play()
        .then(() => {
            gameState.audioPlayed = true;
        })
        .catch(error => {
            console.error('Error al reproducir:', error);
            gameState.audioError = true;
            elements.playBtn.disabled = false;
            elements.audioIcon.classList.remove('playing');
            elements.playBtnText.textContent = 'Error de audio';
        });
}

// Manejar fin de audio
elements.audioElement.addEventListener('ended', () => {
    if (!gameState.audioError) {
        elements.playBtn.disabled = false;
        elements.audioIcon.classList.remove('playing');
        elements.playBtnText.textContent = 'Repetir';
    }
});

// Manejar respuesta
function handleAnswer(selectedLetter, btn) {
    if (gameState.answered) return;
    
    gameState.answered = true;
    elements.skipBtn.disabled = true;
    elements.playBtn.disabled = true;
    
    const allButtons = elements.optionsGrid.querySelectorAll('.option-btn');
    allButtons.forEach(b => b.disabled = true);
    
    const isCorrect = selectedLetter === gameState.currentLetter;
    
    if (isCorrect) {
        handleCorrectAnswer(btn, allButtons);
    } else {
        handleIncorrectAnswer(btn, allButtons);
    }
    
    updateDisplay();
    elements.nextBtn.disabled = false;
}

// Respuesta correcta
function handleCorrectAnswer(btn, allButtons) {
    btn.classList.add('correct');
    gameState.correctAnswers++;
    gameState.streak++;
    gameState.maxStreak = Math.max(gameState.maxStreak, gameState.streak);
    
    // Calcular puntos
    const streakBonus = gameState.streak > 1 ? (gameState.streak - 1) * POINTS_STREAK_BONUS : 0;
    const points = POINTS_BASE + streakBonus;
    gameState.score += points;
    
    // Feedback visual
    elements.questionHint.textContent = `Correcto +${points} puntos`;
    elements.questionHint.style.color = 'var(--success)';
    elements.questionHint.classList.add('show-feedback');
    
    if (gameState.streak > 1) {
        elements.streakDisplay.classList.add('streak-active');
        setTimeout(() => elements.streakDisplay.classList.remove('streak-active'), 500);
    }
    
    showToast(`Excelente +${points} puntos`, 'success');
}

// Respuesta incorrecta
function handleIncorrectAnswer(btn, allButtons) {
    btn.classList.add('incorrect');
    gameState.incorrectAnswers++;
    gameState.streak = 0;
    
    // Mostrar respuesta correcta
    allButtons.forEach(b => {
        if (b.dataset.letter === gameState.currentLetter) {
            b.classList.add('correct');
        } else if (b !== btn) {
            b.classList.add('disabled-option');
        }
    });
    
    elements.questionHint.textContent = `Incorrecto. La respuesta era: ${gameState.currentLetter.toUpperCase()}`;
    elements.questionHint.style.color = 'var(--danger)';
    elements.questionHint.classList.add('show-feedback');
    
    showToast('Respuesta incorrecta', 'error');
}

// Siguiente pregunta
function nextQuestion() {
    gameState.currentQuestion++;
    
    if (gameState.currentQuestion >= TOTAL_QUESTIONS) {
        showResults();
    } else {
        generateQuestion();
        updateDisplay();
    }
}

// Saltar pregunta
function skipQuestion() {
    if (gameState.answered) return;
    
    gameState.answered = true;
    gameState.incorrectAnswers++;
    gameState.streak = 0;
    elements.skipBtn.disabled = true;
    elements.playBtn.disabled = true;
    
    const allButtons = elements.optionsGrid.querySelectorAll('.option-btn');
    allButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.letter === gameState.currentLetter) {
            btn.classList.add('correct');
        } else {
            btn.classList.add('disabled-option');
        }
    });
    
    elements.questionHint.textContent = `Pregunta saltada. La respuesta era: ${gameState.currentLetter.toUpperCase()}`;
    elements.questionHint.style.color = 'var(--warning)';
    elements.questionHint.classList.add('show-feedback');
    
    updateDisplay();
    elements.nextBtn.disabled = false;
    
    showToast('Pregunta saltada', 'warning');
}

// Actualizar display
function updateDisplay() {
    elements.currentQuestionDisplay.textContent = `${gameState.currentQuestion + 1}/${TOTAL_QUESTIONS}`;
    elements.scoreDisplay.textContent = gameState.score;
    elements.correctDisplay.textContent = gameState.correctAnswers;
    elements.streakDisplay.textContent = gameState.streak;
    
    const progress = ((gameState.currentQuestion + 1) / TOTAL_QUESTIONS) * 100;
    elements.progressText.textContent = `${Math.round(progress)}%`;
    elements.progressFill.style.width = `${progress}%`;
}

// Mostrar resultados
function showResults() {
    const accuracy = Math.round((gameState.correctAnswers / TOTAL_QUESTIONS) * 100);
    
    elements.finalScore.textContent = gameState.score;
    elements.finalCorrect.textContent = gameState.correctAnswers;
    elements.finalIncorrect.textContent = gameState.incorrectAnswers;
    elements.finalAccuracy.textContent = `${accuracy}%`;
    
    // Determinar calificación
    let rating = '';
    let ratingClass = '';
    
    if (accuracy >= 90) {
        rating = 'Excelente';
        ratingClass = 'rating-excellent';
    } else if (accuracy >= 75) {
        rating = 'Muy Bien';
        ratingClass = 'rating-good';
    } else if (accuracy >= 60) {
        rating = 'Bien';
        ratingClass = 'rating-average';
    } else {
        rating = 'Sigue Practicando';
        ratingClass = 'rating-poor';
    }
    
    elements.performanceRating.textContent = rating;
    elements.performanceRating.className = `performance-rating ${ratingClass}`;
    
    elements.resultsModal.classList.add('show');
}

// Reiniciar juego
function restartGame() {
    elements.resultsModal.classList.remove('show');
    initGame();
}

// Mostrar toast notification
function showToast(message, type = 'info') {
    // Remover toast anterior si existe
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const icons = {
        success: '',
        error: '',
        warning: '',
        info: ''
    };
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Event Listeners
elements.playBtn.addEventListener('click', playAudio);
elements.nextBtn.addEventListener('click', nextQuestion);
elements.skipBtn.addEventListener('click', skipQuestion);
elements.restartBtn.addEventListener('click', restartGame);

// Prevenir que el modal se cierre al hacer click en el contenido
elements.resultsModal.addEventListener('click', (e) => {
    if (e.target === elements.resultsModal) {
        // No hacer nada - mantener modal abierto
    }
});

// Atajos de teclado
document.addEventListener('keydown', (e) => {
    if (gameState.answered) return;
    
    // Espacio para reproducir audio
    if (e.code === 'Space') {
        e.preventDefault();
        if (!elements.playBtn.disabled) {
            playAudio();
        }
    }
    
    // Enter para siguiente
    if (e.code === 'Enter' && !elements.nextBtn.disabled) {
        e.preventDefault();
        nextQuestion();
    }
    
    // Números 1-8 para seleccionar opciones
    if (e.key >= '1' && e.key <= '8') {
        e.preventDefault();
        const index = parseInt(e.key) - 1;
        const buttons = elements.optionsGrid.querySelectorAll('.option-btn');
        if (buttons[index] && !buttons[index].disabled) {
            buttons[index].click();
        }
    }
});

// Iniciar juego cuando carga la página
window.addEventListener('load', () => {
    initGame();
});

// Prevenir que el usuario abandone por accidente
window.addEventListener('beforeunload', (e) => {
    if (gameState.currentQuestion > 0 && gameState.currentQuestion < TOTAL_QUESTIONS) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// Función para volver a actividades
function goBack() {
    if (gameState.currentQuestion > 0 && gameState.currentQuestion < TOTAL_QUESTIONS) {
        if (confirm('Estas seguro? Perderas tu progreso actual.')) {
            window.location.href = 'actividades.html';
        }
    } else {
        window.location.href = 'actividades.html';
    }
}