// ========== ACTIVIDAD 1: QUIZ ==========

const questionsDatabase = {
    easy: [
        {
            question: "¿Cómo se dice '¿Qué?' en turco?",
            options: ["Ne?", "Kim?", "Nerede?", "Nasıl?"],
            correct: 0,
            explanation: "'Ne?' significa '¿Qué?' en turco. Se usa para preguntar sobre cosas u objetos."
        },
        {
            question: "¿Qué significa 'Kim?'",
            options: ["¿Dónde?", "¿Quién?", "¿Cómo?", "¿Cuándo?"],
            correct: 1,
            explanation: "'Kim?' significa '¿Quién?' en turco. Se usa para preguntar sobre personas."
        },
        {
            question: "¿Cómo se dice '¿Dónde?' en turco?",
            options: ["Ne?", "Nasıl?", "Nerede?", "Ne zaman?"],
            correct: 2,
            explanation: "'Nerede?' significa '¿Dónde?' en turco. Se usa para preguntar sobre ubicación."
        },
        {
            question: "¿Qué significa 'Nasıl?'",
            options: ["¿Cómo?", "¿Por qué?", "¿Cuándo?", "¿Cuántos?"],
            correct: 0,
            explanation: "'Nasıl?' significa '¿Cómo?' en turco. Se usa para preguntar sobre manera o estado."
        },
        {
            question: "¿Cómo se dice '¿Por qué?' en turco?",
            options: ["Nasıl?", "Neden?", "Ne?", "Kaç?"],
            correct: 1,
            explanation: "'Neden?' significa '¿Por qué?' en turco. Se usa para preguntar sobre razones."
        },
        {
            question: "¿Qué significa 'Ne zaman?'",
            options: ["¿Qué?", "¿Cuándo?", "¿Dónde?", "¿Cuántos?"],
            correct: 1,
            explanation: "'Ne zaman?' significa '¿Cuándo?' en turco. Se usa para preguntar sobre tiempo."
        },
        {
            question: "¿Cómo se dice '¿Cuántos?' en turco?",
            options: ["Kim?", "Ne?", "Kaç?", "Hangi?"],
            correct: 2,
            explanation: "'Kaç?' significa '¿Cuántos?' en turco. Se usa para preguntar sobre cantidad."
        },
        {
            question: "¿Qué significa 'Hangi?'",
            options: ["¿Quién?", "¿Cuál?", "¿Dónde?", "¿Por qué?"],
            correct: 1,
            explanation: "'Hangi?' significa '¿Cuál?' o '¿Qué?' (para elegir). Se usa para seleccionar entre opciones."
        }
    ],
    medium: [
        {
            question: "Traduce: '¿Qué estás haciendo?'",
            options: ["Ne yapıyorsun?", "Kim geldi?", "Nerede oturuyorsun?", "Nasıl gidiyorsun?"],
            correct: 0,
            explanation: "'Ne yapıyorsun?' significa '¿Qué estás haciendo?'. 'Ne' = qué, 'yapıyorsun' = estás haciendo."
        },
        {
            question: "¿Cómo se pregunta '¿Dónde vives?'",
            options: ["Ne yapıyorsun?", "Nerede yaşıyorsun?", "Kim geldi?", "Ne zaman geliyorsun?"],
            correct: 1,
            explanation: "'Nerede yaşıyorsun?' significa '¿Dónde vives?'. 'Nerede' = dónde, 'yaşıyorsun' = vives."
        },
        {
            question: "¿Qué significa 'Kaç yaşındasın?'",
            options: ["¿Cómo estás?", "¿Cuántos años tienes?", "¿Qué quieres?", "¿Dónde estás?"],
            correct: 1,
            explanation: "'Kaç yaşındasın?' significa '¿Cuántos años tienes?'. 'Kaç' = cuántos, 'yaşında' = años de edad."
        },
        {
            question: "Traduce: '¿Quién vino?'",
            options: ["Kim o?", "Kim geldi?", "Ne geldi?", "Nerede geldi?"],
            correct: 1,
            explanation: "'Kim geldi?' significa '¿Quién vino?'. 'Kim' = quién, 'geldi' = vino."
        },
        {
            question: "¿Cómo se dice '¿A qué hora?'",
            options: ["Ne zaman?", "Kaç?", "Saat kaçta?", "Hangi saat?"],
            correct: 2,
            explanation: "'Saat kaçta?' significa '¿A qué hora?'. Literalmente: '¿En cuánto del reloj?'."
        },
        {
            question: "¿Qué significa 'Bu ne?'",
            options: ["¿Quién es?", "¿Qué es esto?", "¿Dónde está?", "¿Cómo es?"],
            correct: 1,
            explanation: "'Bu ne?' significa '¿Qué es esto?'. 'Bu' = esto, 'ne' = qué."
        },
        {
            question: "Traduce: '¿Cómo estás?'",
            options: ["Nasılsın?", "Ne yapıyorsun?", "Neredesin?", "Kim o?"],
            correct: 0,
            explanation: "'Nasılsın?' significa '¿Cómo estás?'. Es la forma más común de preguntar por el estado."
        },
        {
            question: "¿Qué significa 'Nereden geliyorsun?'",
            options: ["¿Dónde vives?", "¿De dónde vienes?", "¿Cuándo vienes?", "¿Cómo vienes?"],
            correct: 1,
            explanation: "'Nereden geliyorsun?' significa '¿De dónde vienes?'. 'Nereden' = de dónde."
        }
    ],
    hard: [
        {
            question: "¿Cuál es la partícula interrogativa correcta? 'Türk ___?' (¿Eres turco?)",
            options: ["mi", "mı", "mu", "mü"],
            correct: 3,
            explanation: "'Türk müsün?' es correcto. Después de 'ü' (vocal frontal redondeada) se usa 'mü'."
        },
        {
            question: "Completa: 'Geliyor ___?' (¿Viene?)",
            options: ["mi", "mı", "mu", "mü"],
            correct: 2,
            explanation: "'Geliyor musun?' es correcto. Después de 'o' (vocal posterior redondeada) se usa 'mu'."
        },
        {
            question: "¿Qué pregunta es correcta para '¿Por qué no viniste?'",
            options: ["Neden gelmedin?", "Niçin geldin?", "Ne zaman gelmedin?", "Nasıl gelmedin?"],
            correct: 0,
            explanation: "'Neden gelmedin?' es correcto. 'Neden' = por qué, 'gelmedin' = no viniste."
        },
        {
            question: "Diferencia: '¿Cuál es la pregunta sobre ubicación?'",
            options: ["Nereden?", "Nerede?", "Nereye?", "Todas"],
            correct: 1,
            explanation: "'Nerede?' = ¿Dónde? (ubicación estática). 'Nereden?' = ¿De dónde? 'Nereye?' = ¿A dónde?"
        },
        {
            question: "¿Cuál es la forma más formal de '¿Por qué?'",
            options: ["Neden?", "Niçin?", "Ne için?", "Nasıl?"],
            correct: 1,
            explanation: "'Niçin?' es la forma más formal y literaria de '¿Por qué?'. 'Neden?' es más coloquial."
        },
        {
            question: "Completa: 'Evde ___?' (¿Estás en casa?)",
            options: ["mi", "misin", "mısın", "musun"],
            correct: 1,
            explanation: "'Evde misin?' es correcto. Después de 'e' (vocal frontal) se usa 'mi' + 'sin' (tú)."
        },
        {
            question: "¿Qué significa 'Hangi renk istiyorsun?'",
            options: ["¿Qué/Cuál color quieres?", "¿Cuántos colores?", "¿Dónde está el color?", "¿Por qué color?"],
            correct: 0,
            explanation: "'Hangi renk istiyorsun?' significa '¿Qué/Cuál color quieres?'. 'Hangi' se usa para elegir."
        },
        {
            question: "¿Cuál es correcta? 'Öğrenci ___?' (¿Eres estudiante?)",
            options: ["mi", "misin", "mısın", "musun"],
            correct: 1,
            explanation: "'Öğrenci misin?' es correcto. Después de 'i' (vocal frontal) se usa 'mi' + 'sin'."
        },
        {
            question: "Completa la pregunta más natural: '___ yapmalıyım?' (¿Qué debo hacer?)",
            options: ["Kim", "Ne", "Nerede", "Nasıl"],
            correct: 1,
            explanation: "'Ne yapmalıyım?' significa '¿Qué debo hacer?'. 'Ne' = qué, es la más natural aquí."
        }
    ]
};

// Variables del juego
let currentDifficulty = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let streak = 0;
let maxStreak = 0;

// Función para seleccionar dificultad
function selectDifficulty(difficulty) {
    document.querySelectorAll('.difficulty-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`.difficulty-card.${difficulty}`);
    selectedCard.classList.add('selected');
    
    currentDifficulty = difficulty;
    document.getElementById('start-btn').disabled = false;
}

// Función para iniciar el juego
function startGame() {
    if (!currentDifficulty) return;
    
    const allQuestions = [...questionsDatabase[currentDifficulty]];
    currentQuestions = shuffleArray(allQuestions).slice(0, 5);
    
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    streak = 0;
    maxStreak = 0;
    
    document.getElementById('difficulty-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    document.getElementById('results-screen').style.display = 'none';
    
    const badge = document.getElementById('current-difficulty');
    badge.className = `difficulty-badge ${currentDifficulty}`;
    badge.textContent = currentDifficulty === 'easy' ? 'Fácil' : 
                       currentDifficulty === 'medium' ? 'Medio' : 'Difícil';
    
    displayQuestion();
}

// Función para mostrar pregunta
function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    document.getElementById('question-number').textContent = `Pregunta ${currentQuestionIndex + 1}`;
    document.getElementById('question-text').textContent = question.question;
    
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-label').textContent = `Pregunta ${currentQuestionIndex + 1} de ${currentQuestions.length}`;
    
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => checkAnswer(index);
        container.appendChild(button);
    });
    
    document.getElementById('feedback-container').innerHTML = '';
    document.getElementById('next-btn').style.display = 'none';
    
    updateStats();
}

// Función para verificar respuesta
function checkAnswer(selectedIndex) {
    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === question.correct;
    
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    if (isCorrect) {
        const points = currentDifficulty === 'easy' ? 10 : 
                      currentDifficulty === 'medium' ? 20 : 30;
        score += points;
        correctAnswers++;
        streak++;
        maxStreak = Math.max(maxStreak, streak);
    } else {
        streak = 0;
    }
    
    const feedbackContainer = document.getElementById('feedback-container');
    const feedback = document.createElement('div');
    feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">
            ${isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}
        </div>
        <div>${question.explanation}</div>
    `;
    feedbackContainer.innerHTML = '';
    feedbackContainer.appendChild(feedback);
    
    updateStats();
    
    if (currentQuestionIndex < currentQuestions.length - 1) {
        document.getElementById('next-btn').style.display = 'inline-block';
    } else {
        setTimeout(showResults, 1500);
    }
}

// Función para siguiente pregunta
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        displayQuestion();
    }
}

// Función para actualizar estadísticas
function updateStats() {
    document.getElementById('score-display').textContent = score;
    document.getElementById('streak-display').textContent = `${streak}🔥`;
    document.getElementById('correct-display').textContent = `${correctAnswers}/${currentQuestions.length}`;
}

// Función para mostrar resultados
function showResults() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('results-screen').style.display = 'block';
    
    const accuracy = Math.round((correctAnswers / currentQuestions.length) * 100);
    
    const icon = document.getElementById('results-icon');
    if (accuracy === 100) {
        icon.textContent = '🏆';
    } else if (accuracy >= 80) {
        icon.textContent = '⭐';
    } else if (accuracy >= 60) {
        icon.textContent = '👍';
    } else {
        icon.textContent = '💪';
    }
    
    document.getElementById('final-score').textContent = `${score} puntos`;
    document.getElementById('final-correct').textContent = `${correctAnswers}/${currentQuestions.length}`;
    document.getElementById('final-accuracy').textContent = `${accuracy}%`;
    document.getElementById('final-streak').textContent = `${maxStreak}🔥`;
    
    const message = document.getElementById('performance-message');
    if (accuracy === 100) {
        message.textContent = '¡Perfecto! 🎉 ¡Dominas las preguntas en turco!';
    } else if (accuracy >= 80) {
        message.textContent = '¡Excelente trabajo! 🌟 Tienes un muy buen conocimiento.';
    } else if (accuracy >= 60) {
        message.textContent = '¡Bien hecho! 👏 Vas por buen camino, sigue practicando.';
    } else {
        message.textContent = '¡Sigue intentando! 💪 La práctica hace al maestro.';
    }
}

// Función para reiniciar el juego
function resetGame() {
    currentDifficulty = null;
    currentQuestions = [];
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    streak = 0;
    maxStreak = 0;
    
    document.querySelectorAll('.difficulty-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    document.getElementById('start-btn').disabled = true;
    document.getElementById('difficulty-screen').style.display = 'block';
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('results-screen').style.display = 'none';
}

// Función auxiliar para mezclar array
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// ========== ACTIVIDAD 2: CONSTRUCTOR DE ORACIONES ==========

const sentenceExercises = [
    {
        prompt: "Forma la pregunta: '¿Dónde vives?'",
        words: ["Nerede", "yaşıyorsun", "?"],
        correctOrder: ["Nerede", "yaşıyorsun", "?"]
    },
    {
        prompt: "Forma la pregunta: '¿Qué estás haciendo?'",
        words: ["Ne", "yapıyorsun", "?"],
        correctOrder: ["Ne", "yapıyorsun", "?"]
    },
    {
        prompt: "Forma la pregunta: '¿Quién vino?'",
        words: ["Kim", "geldi", "?"],
        correctOrder: ["Kim", "geldi", "?"]
    },
    {
        prompt: "Forma la pregunta: '¿Cuántos años tienes?'",
        words: ["Kaç", "yaşındasın", "?"],
        correctOrder: ["Kaç", "yaşındasın", "?"]
    },
    {
        prompt: "Forma la pregunta: '¿Cuándo vienes?'",
        words: ["Ne", "zaman", "geliyorsun", "?"],
        correctOrder: ["Ne", "zaman", "geliyorsun", "?"]
    },
    {
        prompt: "Forma la pregunta: '¿Cómo estás?'",
        words: ["Nasılsın", "?"],
        correctOrder: ["Nasılsın", "?"]
    },
    {
        prompt: "Forma la pregunta: '¿Por qué no viniste?'",
        words: ["Neden", "gelmedin", "?"],
        correctOrder: ["Neden", "gelmedin", "?"]
    },
    {
        prompt: "Forma la pregunta: '¿Qué es esto?'",
        words: ["Bu", "ne", "?"],
        correctOrder: ["Bu", "ne", "?"]
    }
];

let currentSentenceIndex = 0;
let selectedWords = [];

function initSentenceBuilder() {
    loadSentenceExercise();
}

function loadSentenceExercise() {
    if (currentSentenceIndex >= sentenceExercises.length) {
        currentSentenceIndex = 0;
    }
    
    const exercise = sentenceExercises[currentSentenceIndex];
    document.getElementById('builder-prompt').textContent = exercise.prompt;
    
    const wordBank = document.getElementById('word-bank');
    wordBank.innerHTML = '';
    
    const shuffledWords = shuffleArray([...exercise.words]);
    shuffledWords.forEach((word, index) => {
        const tile = document.createElement('div');
        tile.className = 'word-tile';
        tile.textContent = word;
        tile.onclick = () => selectWord(word, tile);
        tile.dataset.word = word;
        wordBank.appendChild(tile);
    });
    
    clearSentence();
}

function selectWord(word, tile) {
    if (tile.classList.contains('used')) return;
    
    selectedWords.push(word);
    tile.classList.add('used');
    
    updateSentenceArea();
}

function updateSentenceArea() {
    const sentenceArea = document.getElementById('sentence-area');
    sentenceArea.innerHTML = '';
    
    if (selectedWords.length === 0) {
        const prompt = document.createElement('span');
        prompt.className = 'sentence-prompt';
        prompt.textContent = 'Arrastra las palabras aquí...';
        sentenceArea.appendChild(prompt);
    } else {
        selectedWords.forEach((word, index) => {
            const wordDiv = document.createElement('div');
            wordDiv.className = 'sentence-word';
            wordDiv.textContent = word;
            wordDiv.onclick = () => removeWord(index);
            sentenceArea.appendChild(wordDiv);
        });
    }
}

function removeWord(index) {
    const word = selectedWords[index];
    selectedWords.splice(index, 1);
    
    const tiles = document.querySelectorAll('.word-tile');
    tiles.forEach(tile => {
        if (tile.dataset.word === word && tile.classList.contains('used')) {
            tile.classList.remove('used');
            return;
        }
    });
    
    updateSentenceArea();
}

function clearSentence() {
    selectedWords = [];
    const tiles = document.querySelectorAll('.word-tile');
    tiles.forEach(tile => tile.classList.remove('used'));
    updateSentenceArea();
    document.getElementById('sentence-feedback').innerHTML = '';
}

function checkSentence() {
    const exercise = sentenceExercises[currentSentenceIndex];
    const isCorrect = JSON.stringify(selectedWords) === JSON.stringify(exercise.correctOrder);
    
    const feedback = document.getElementById('sentence-feedback');
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    
    if (isCorrect) {
        feedbackDiv.innerHTML = `
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">✅ ¡Correcto!</div>
            <div>Has formado la pregunta correctamente: <strong>${selectedWords.join(' ')}</strong></div>
        `;
    } else {
        feedbackDiv.innerHTML = `
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">❌ Incorrecto</div>
            <div>El orden correcto es: <strong>${exercise.correctOrder.join(' ')}</strong></div>
        `;
    }
    
    feedback.innerHTML = '';
    feedback.appendChild(feedbackDiv);
}

function nextSentence() {
    currentSentenceIndex++;
    loadSentenceExercise();
}

// Inicializar el constructor de oraciones cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initSentenceBuilder();
});