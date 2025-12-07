// Sistema de rondas para completar frases con verbos en turco
let currentRoundSentences = 1;
let totalScoreSentences = 0;
let roundScoresSentences = [];

// Datos de las 5 rondas para completar frases
const sentenceRounds = [
    {
        sentences: [
            {
                id: 'verb1',
                sentence: 'Ben kitap ___.',
                translation: '(Yo leo un libro)',
                answer: 'okuyorum'
            },
            {
                id: 'verb2',
                sentence: 'O eve ___.',
                translation: '(Él va a casa)',
                answer: 'gidiyor'
            }
        ]
    },
    {
        sentences: [
            {
                id: 'verb1',
                sentence: 'Sen mektup ___.',
                translation: '(Tú escribes una carta)',
                answer: 'yazıyorsun'
            },
            {
                id: 'verb2',
                sentence: 'Biz çay ___.',
                translation: '(Nosotros bebemos té)',
                answer: 'içiyoruz'
            }
        ]
    },
    {
        sentences: [
            {
                id: 'verb1',
                sentence: 'Ben yemek ___.',
                translation: '(Yo cocino comida)',
                answer: 'yapıyorum'
            },
            {
                id: 'verb2',
                sentence: 'Onlar müzik ___.',
                translation: '(Ellos escuchan música)',
                answer: 'dinliyorlar'
            }
        ]
    },
    {
        sentences: [
            {
                id: 'verb1',
                sentence: 'Sen televizyon ___.',
                translation: '(Tú ves televisión)',
                answer: 'seyrediyorsun'
            },
            {
                id: 'verb2',
                sentence: 'O Türkçe ___.',
                translation: '(Él estudia turco)',
                answer: 'öğreniyor'
            }
        ]
    },
    {
        sentences: [
            {
                id: 'verb1',
                sentence: 'Biz parkta ___.',
                translation: '(Nosotros corremos en el parque)',
                answer: 'koşuyoruz'
            },
            {
                id: 'verb2',
                sentence: 'Sen telefonda ___.',
                translation: '(Tú hablas por teléfono)',
                answer: 'konuşuyorsun'
            }
        ]
    }
];

function loadRoundSentences(roundNum) {
    const round = sentenceRounds[roundNum - 1];
    const questionsContainer = document.getElementById('sentence-questions');
    
    questionsContainer.innerHTML = '';
    
    round.sentences.forEach((s, index) => {
        const div = document.createElement('div');
        div.className = 'sentence-item';
        div.innerHTML = `
            <p>${s.sentence} ${s.translation}</p>
            <input type="text" id="${s.id}" ">
        `;
        questionsContainer.appendChild(div);
    });
    
    // Actualizar números de ronda
    document.getElementById('current-round-sentences').textContent = roundNum;
    document.getElementById('round-number-sentences').textContent = roundNum;
    
    // Limpiar resultados previos
    document.getElementById('verb-sentences-result').innerHTML = '';
    document.getElementById('detailed-feedback-sentences').style.display = 'none';
    
    // Resetear botones
    document.getElementById('check-sentences-btn').style.display = 'inline-block';
    document.getElementById('next-sentences-btn').style.display = 'none';
    document.getElementById('reset-sentences-btn').style.display = 'none';
}

function checkVerbSentences() {
    const round = sentenceRounds[currentRoundSentences - 1];
    let correct = 0;
    let total = round.sentences.length;
    let detailedResults = [];
    
    round.sentences.forEach(s => {
        const userAnswer = document.getElementById(s.id).value.toLowerCase().trim();
        const correctAnswer = s.answer.toLowerCase();
        const isCorrect = userAnswer === correctAnswer;
        
        if (isCorrect) {
            correct++;
        }
        
        detailedResults.push({
            sentence: s.sentence,
            translation: s.translation,
            userAnswer: document.getElementById(s.id).value.trim() || '(vacío)',
            correctAnswer: s.answer,
            isCorrect: isCorrect
        });
    });
    
    // Calcular puntos de la ronda
    const roundPoints = Math.round((correct / total) * 100);
    roundScoresSentences.push(roundPoints);
    totalScoreSentences += roundPoints;
    
    // Mostrar resultado de la ronda
    const result = document.getElementById('verb-sentences-result');
    if (correct === total) {
        result.innerHTML = `<div class="result correct">¡Perfecto! ${correct}/${total} correctas (+${roundPoints} puntos)</div>`;
    } else {
        result.innerHTML = `<div class="result incorrect">${correct}/${total} correctas (+${roundPoints} puntos)</div>`;
    }
    
    // Mostrar feedback detallado
    showDetailedFeedbackSentences(detailedResults);
    
    // Actualizar puntaje total
    document.getElementById('total-score-sentences').textContent = totalScoreSentences;
    
    // Controlar botones
    document.getElementById('check-sentences-btn').style.display = 'none';
    
    if (currentRoundSentences < 5) {
        document.getElementById('next-sentences-btn').style.display = 'inline-block';
    } else {
        // Juego completado
        setTimeout(showFinalResultsSentences, 1500);
    }
}

function showDetailedFeedbackSentences(results) {
    const feedbackContainer = document.getElementById('detailed-feedback-sentences');
    const answerDetails = document.getElementById('answer-details-sentences');
    
    answerDetails.innerHTML = '';
    
    results.forEach(result => {
        const div = document.createElement('div');
        div.className = `answer-item ${result.isCorrect ? 'correct' : 'incorrect'}`;
        
        if (result.isCorrect) {
            div.innerHTML = `
                <div class="sentence-context">
                    <span class="sentence-text">${result.sentence} ${result.translation}</span>
                </div>
                <div class="answer-feedback">
                    <span class="user-answer correct">✓ ${result.userAnswer}</span>
                </div>
            `;
        } else {
            div.innerHTML = `
                <div class="sentence-context">
                    <span class="sentence-text">${result.sentence} ${result.translation}</span>
                </div>
                <div class="answer-feedback">
                    <span class="user-answer incorrect">✗ ${result.userAnswer}</span>
                    <span class="correct-answer">→ ${result.correctAnswer}</span>
                </div>
            `;
        }
        
        answerDetails.appendChild(div);
    });
    
    feedbackContainer.style.display = 'block';
}

function nextRoundSentences() {
    currentRoundSentences++;
    loadRoundSentences(currentRoundSentences);
}

function showFinalResultsSentences() {
    document.getElementById('round-container-sentences').style.display = 'none';
    document.getElementById('final-results-sentences').style.display = 'block';
    
    const averageScore = Math.round(totalScoreSentences / 5);
    const maxPossibleScore = 500; // 5 rondas × 100 puntos máximo
    
    document.getElementById('final-score-sentences').innerHTML = `
        <p>Puntaje Total: <strong>${totalScoreSentences}/${maxPossibleScore}</strong></p>
        <p>Promedio por Ronda: <strong>${averageScore}/100</strong></p>
    `;
    
    let performanceMessage = '';
    let messageClass = '';
    
    if (averageScore >= 90) {
        performanceMessage = '¡Excelente! Dominas perfectamente el uso de verbos en contexto.';
        messageClass = 'excellent';
    } else if (averageScore >= 70) {
        performanceMessage = '¡Muy bien! Tienes un buen manejo de los verbos en frases.';
        messageClass = 'good';
    } else if (averageScore >= 50) {
        performanceMessage = 'Bien, pero necesitas practicar más el contexto de los verbos.';
        messageClass = 'average';
    } else {
        performanceMessage = 'Necesitas repasar las conjugaciones y su uso en frases.';
        messageClass = 'needs-improvement';
    }
    
    document.getElementById('performance-message-sentences').innerHTML = `
        <div class="performance ${messageClass}">${performanceMessage}</div>
    `;
}

function resetGameSentences() {
    currentRoundSentences = 1;
    totalScoreSentences = 0;
    roundScoresSentences = [];
    
    // Mostrar container principal y ocultar resultados finales
    document.getElementById('round-container-sentences').style.display = 'block';
    document.getElementById('final-results-sentences').style.display = 'none';
    
    // Resetear puntajes en pantalla
    document.getElementById('total-score-sentences').textContent = '0';
    
    // Cargar primera ronda
    loadRoundSentences(1);
}

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Solo inicializar si el elemento existe en la página
    if (document.getElementById('sentence-questions')) {
        loadRoundSentences(1);
    }
});