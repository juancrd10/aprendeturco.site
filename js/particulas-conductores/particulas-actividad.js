// Base de datos de preguntas por dificultad
const questionsDatabase = {
    easy: [
        {
            question: "¿Cómo se dice 'y' en turco?",
            options: ["ve", "ama", "veya", "çünkü"],
            correct: 0,
            explanation: "'ve' significa 'y' en turco. Ejemplo: Türkçe ve İngilizce (Turco y inglés)"
        },
        {
            question: "¿Qué significa 'ama'?",
            options: ["y", "pero", "o", "porque"],
            correct: 1,
            explanation: "'ama' significa 'pero'. Ejemplo: Yorgunum ama mutluyum (Estoy cansado pero feliz)"
        },
        {
            question: "Completa: Çay ___ kahve? (¿Té o café?)",
            options: ["ve", "ama", "veya", "çünkü"],
            correct: 2,
            explanation: "'veya' significa 'o'. Se usa para dar opciones."
        },
        {
            question: "¿Qué significa 'çünkü'?",
            options: ["pero", "y", "porque", "o"],
            correct: 2,
            explanation: "'çünkü' significa 'porque'. Ejemplo: Evdeyim çünkü hastayım (Estoy en casa porque estoy enfermo)"
        },
        {
            question: "Completa: Ali ___ Ayşe (Ali y Ayşe)",
            options: ["ama", "ve", "çünkü", "veya"],
            correct: 1,
            explanation: "'ve' es el conector para unir dos elementos, significa 'y'."
        },
        {
            question: "¿Cuál es otro conector para decir 'o'?",
            options: ["ve", "ya da", "ama", "ki"],
            correct: 1,
            explanation: "'ya da' también significa 'o' y es más coloquial que 'veya'."
        },
        {
            question: "Completa: Zengin ___ mutsuz (Rico pero infeliz)",
            options: ["ve", "veya", "ama", "çünkü"],
            correct: 2,
            explanation: "'ama' es el conector de contraste más común, significa 'pero'."
        },
        {
            question: "¿Qué significa 'ki'?",
            options: ["y", "que", "o", "pero"],
            correct: 1,
            explanation: "'ki' significa 'que' y se usa en construcciones consecutivas y explicativas."
        }
    ],
    medium: [
        {
            question: "¿Cuál es la versión formal de 'ama'?",
            options: ["veya", "fakat", "yani", "hatta"],
            correct: 1,
            explanation: "'fakat' es la versión formal de 'ama', ambos significan 'pero'."
        },
        {
            question: "Completa: ___ gelirsen mutlu olurum (Si vienes seré feliz)",
            options: ["Çünkü", "Eğer", "Ama", "Yani"],
            correct: 1,
            explanation: "'eğer' introduce oraciones condicionales, significa 'si'."
        },
        {
            question: "¿Qué significa 'yani'?",
            options: ["pero", "es decir", "porque", "si"],
            correct: 1,
            explanation: "'yani' significa 'es decir' u 'o sea', se usa para reformular o explicar."
        },
        {
            question: "Completa: Herkes geldi, ___ patron (Todos vinieron, incluso el jefe)",
            options: ["ama", "yani", "hatta", "fakat"],
            correct: 2,
            explanation: "'hatta' significa 'incluso' o 'hasta', añade énfasis."
        },
        {
            question: "¿Qué significa 'ancak'?",
            options: ["y", "o", "sin embargo", "porque"],
            correct: 2,
            explanation: "'ancak' significa 'sin embargo', es un conector adversativo."
        },
        {
            question: "Completa la estructura: ___ akıllı ___ çalışkan (Tanto inteligente como trabajador)",
            options: ["ve... ve...", "hem... hem...", "ne... ne...", "ya... ya..."],
            correct: 1,
            explanation: "'hem... hem...' es la estructura para 'tanto... como...'."
        },
        {
            question: "¿Qué estructura significa 'ni... ni...'?",
            options: ["hem... hem...", "ya... ya...", "ne... ne...", "de... de..."],
            correct: 2,
            explanation: "'ne... ne...' expresa negación doble: 'ni... ni...'."
        },
        {
            question: "Completa: Hastaydım, ___ gelemedim (Estaba enfermo, por eso no pude venir)",
            options: ["çünkü", "bu yüzden", "eğer", "ama"],
            correct: 1,
            explanation: "'bu yüzden' significa 'por eso' o 'por esta razón'."
        }
    ],
    hard: [
        {
            question: "¿Cuál es la versión literaria/formal de 'veya'?",
            options: ["ya da", "yahut", "yoksa", "acaba"],
            correct: 1,
            explanation: "'yahut' es la forma literaria y formal de decir 'o'."
        },
        {
            question: "Completa: ___ gelirse mutlu olur (Si acaso viene será feliz)",
            options: ["Eğer", "Şayet", "Madem", "Nasıl"],
            correct: 1,
            explanation: "'şayet' es una forma más formal de 'eğer', significa 'si acaso'."
        },
        {
            question: "¿Qué significa 'madem'?",
            options: ["si", "aunque", "ya que / puesto que", "porque"],
            correct: 2,
            explanation: "'madem' introduce una causa conocida: 'ya que' o 'puesto que'."
        },
        {
            question: "¿Qué conector significa 'aunque'?",
            options: ["her ne kadar", "madem", "şayet", "yahut"],
            correct: 0,
            explanation: "'her ne kadar' significa 'aunque' y se usa en concesiones."
        },
        {
            question: "Completa: Denedim, ___ olmadı (Lo intenté, sin embargo no funcionó)",
            options: ["ama", "fakat", "ancak", "todas son correctas"],
            correct: 3,
            explanation: "Los tres conectores (ama, fakat, ancak) pueden expresar contraste, con diferentes niveles de formalidad."
        },
        {
            question: "¿Qué significa 'oysa'?",
            options: ["porque", "mientras que / sin embargo", "si", "incluso"],
            correct: 1,
            explanation: "'oysa' expresa contraste con la realidad esperada: 'mientras que' o 'sin embargo'."
        },
        {
            question: "¿Qué estructura se usa para 'sea... o sea...'?",
            options: ["hem... hem...", "ister... ister...", "ne... ne...", "ya... ya..."],
            correct: 1,
            explanation: "'ister... ister...' expresa alternativas: 'sea... o sea...' o 'ya sea... o...'."
        },
        {
            question: "¿Qué significa 'halbuki'?",
            options: ["porque", "cuando en realidad / sin embargo", "si acaso", "incluso"],
            correct: 1,
            explanation: "'halbuki' expresa contraste con una expectativa: 'cuando en realidad' o 'sin embargo'."
        },
        {
            question: "Completa: Öyle güzel ___ tarif edilemez (Tan hermoso que no se puede describir)",
            options: ["ve", "ama", "ki", "çünkü"],
            correct: 2,
            explanation: "'ki' en este contexto introduce una consecuencia: 'tan... que...'."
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
let answeredQuestions = 0;

// Función para seleccionar dificultad
function selectDifficulty(difficulty) {
    // Remover selección previa
    document.querySelectorAll('.difficulty-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Seleccionar nueva dificultad
    const selectedCard = document.querySelector(`.difficulty-card.${difficulty}`);
    selectedCard.classList.add('selected');
    
    currentDifficulty = difficulty;
    document.getElementById('start-btn').disabled = false;
}

// Función para iniciar el juego
function startGame() {
    if (!currentDifficulty) return;
    
    // Seleccionar 5 preguntas aleatorias
    const allQuestions = [...questionsDatabase[currentDifficulty]];
    currentQuestions = shuffleArray(allQuestions).slice(0, 5);
    
    // Resetear variables
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    streak = 0;
    maxStreak = 0;
    answeredQuestions = 0;
    
    // Mostrar pantalla de juego
    document.getElementById('difficulty-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    document.getElementById('results-screen').style.display = 'none';
    
    // Configurar badge de dificultad
    const badge = document.getElementById('current-difficulty');
    badge.className = `difficulty-badge ${currentDifficulty}`;
    badge.textContent = currentDifficulty === 'easy' ? 'Fácil' : 
                       currentDifficulty === 'medium' ? 'Medio' : 'Difícil';
    
    // Mostrar primera pregunta
    displayQuestion();
}

// Función para mostrar pregunta
function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Actualizar número de pregunta
    document.getElementById('question-number').textContent = `Pregunta ${currentQuestionIndex + 1}`;
    document.getElementById('question-text').textContent = question.question;
    
    // Actualizar barra de progreso
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-label').textContent = `Pregunta ${currentQuestionIndex + 1} de ${currentQuestions.length}`;
    
    // Crear opciones
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => checkAnswer(index);
        container.appendChild(button);
    });
    
    // Limpiar feedback y ocultar botón siguiente
    document.getElementById('feedback-container').innerHTML = '';
    document.getElementById('next-btn').style.display = 'none';
    
    // Actualizar estadísticas
    updateStats();
}

// Función para verificar respuesta
function checkAnswer(selectedIndex) {
    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === question.correct;
    
    // Deshabilitar todos los botones
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    // Actualizar puntuación y racha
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
    
    answeredQuestions++;
    
    // Mostrar feedback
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
    
    // Actualizar estadísticas
    updateStats();
    
    // Mostrar botón siguiente o finalizar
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
    
    // Icono según rendimiento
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
    
    // Puntuación final
    document.getElementById('final-score').textContent = `${score} puntos`;
    
    // Estadísticas
    document.getElementById('final-correct').textContent = `${correctAnswers}/${currentQuestions.length}`;
    document.getElementById('final-accuracy').textContent = `${accuracy}%`;
    document.getElementById('final-streak').textContent = `${maxStreak}🔥`;
    
    // Mensaje de rendimiento
    const message = document.getElementById('performance-message');
    if (accuracy === 100) {
        message.textContent = '¡Perfecto! 🎉 Dominas los conectores turcos a la perfección.';
    } else if (accuracy >= 80) {
        message.textContent = '¡Excelente trabajo! 🌟 Tienes un muy buen conocimiento de los conectores.';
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
    answeredQuestions = 0;
    
    // Remover selección de dificultad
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