// Sistema de rondas para conjugación de verbos en turco
let currentRound = 1;
let totalScore = 0;
let roundScores = [];

// Datos de las 5 rondas
const rounds = [
    {
        questions: [
            { id: 'conj1', verb: 'okumak', pronoun: 'Ben', answer: 'okuyorum' },
            { id: 'conj2', verb: 'yapmak', pronoun: 'Sen', answer: 'yapıyorsun' },
            { id: 'conj3', verb: 'gelmek', pronoun: 'O', answer: 'geliyor' }
        ]
    },
    {
        questions: [
            { id: 'conj1', verb: 'yazmak', pronoun: 'Ben', answer: 'yazıyorum' },
            { id: 'conj2', verb: 'içmek', pronoun: 'Sen', answer: 'içiyorsun' },
            { id: 'conj3', verb: 'vermek', pronoun: 'O', answer: 'veriyor' }
        ]
    },
    {
        questions: [
            { id: 'conj1', verb: 'almak', pronoun: 'Ben', answer: 'alıyorum' },
            { id: 'conj2', verb: 'görmek', pronoun: 'Sen', answer: 'görüyorsun' },
            { id: 'conj3', verb: 'bilmek', pronoun: 'O', answer: 'biliyor' }
        ]
    },
    {
        questions: [
            { id: 'conj1', verb: 'koşmak', pronoun: 'Ben', answer: 'koşuyorum' },
            { id: 'conj2', verb: 'düşmek', pronoun: 'Sen', answer: 'düşüyorsun' },
            { id: 'conj3', verb: 'aramak', pronoun: 'O', answer: 'arıyor' }
        ]
    },
    {
        questions: [
            { id: 'conj1', verb: 'söylemek', pronoun: 'Ben', answer: 'söylüyorum' },
            { id: 'conj2', verb: 'dinlemek', pronoun: 'Sen', answer: 'dinliyorsun' },
            { id: 'conj3', verb: 'çalışmak', pronoun: 'O', answer: 'çalışıyor' }
        ]
    }
];

function loadRound(roundNum) {
    const round = rounds[roundNum - 1];
    const questionsContainer = document.getElementById('conjugation-questions');
    
    questionsContainer.innerHTML = '';
    
    round.questions.forEach((q, index) => {
        const p = document.createElement('p');
        p.innerHTML = `${q.pronoun} (${q.verb}): <input type="text" id="${q.id}" ">`;
        questionsContainer.appendChild(p);
    });
    
    // Actualizar números de ronda
    document.getElementById('current-round').textContent = roundNum;
    document.getElementById('round-number').textContent = roundNum;
    
    // Limpiar resultados previos
    document.getElementById('conj-result').innerHTML = '';
    document.getElementById('detailed-feedback').style.display = 'none';
    
    // Resetear botones
    document.getElementById('check-btn').style.display = 'inline-block';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('reset-btn').style.display = 'none';
}

function checkConjugation() {
    const round = rounds[currentRound - 1];
    let correct = 0;
    let total = round.questions.length;
    let detailedResults = [];
    
    round.questions.forEach(q => {
        const userAnswer = document.getElementById(q.id).value.toLowerCase().trim();
        const correctAnswer = q.answer.toLowerCase();
        const isCorrect = userAnswer === correctAnswer;
        
        if (isCorrect) {
            correct++;
        }
        
        detailedResults.push({
            question: `${q.pronoun} (${q.verb})`,
            userAnswer: document.getElementById(q.id).value.trim() || '(vacío)',
            correctAnswer: q.answer,
            isCorrect: isCorrect
        });
    });
    
    // Calcular puntos de la ronda
    const roundPoints = Math.round((correct / total) * 100);
    roundScores.push(roundPoints);
    totalScore += roundPoints;
    
    // Mostrar resultado de la ronda
    const result = document.getElementById('conj-result');
    if (correct === total) {
        result.innerHTML = `<div class="result correct">¡Perfecto! ${correct}/${total} correctas (+${roundPoints} puntos)</div>`;
    } else {
        result.innerHTML = `<div class="result incorrect">${correct}/${total} correctas (+${roundPoints} puntos)</div>`;
    }
    
    // Mostrar feedback detallado
    showDetailedFeedback(detailedResults);
    
    // Actualizar puntaje total
    document.getElementById('total-score').textContent = totalScore;
    
    // Controlar botones
    document.getElementById('check-btn').style.display = 'none';
    
    if (currentRound < 5) {
        document.getElementById('next-btn').style.display = 'inline-block';
    } else {
        // Juego completado
        setTimeout(showFinalResults, 1500);
    }
}

function showDetailedFeedback(results) {
    const feedbackContainer = document.getElementById('detailed-feedback');
    const answerDetails = document.getElementById('answer-details');
    
    answerDetails.innerHTML = '';
    
    results.forEach(result => {
        const div = document.createElement('div');
        div.className = `answer-item ${result.isCorrect ? 'correct' : 'incorrect'}`;
        
        if (result.isCorrect) {
            div.innerHTML = `
                <span class="question">${result.question}:</span>
                <span class="user-answer correct">✓ ${result.userAnswer}</span>
            `;
        } else {
            div.innerHTML = `
                <span class="question">${result.question}:</span>
                <span class="user-answer incorrect">✗ ${result.userAnswer}</span>
                <span class="correct-answer">→ ${result.correctAnswer}</span>
            `;
        }
        
        answerDetails.appendChild(div);
    });
    
    feedbackContainer.style.display = 'block';
}

function nextRound() {
    currentRound++;
    loadRound(currentRound);
}

function showFinalResults() {
    document.getElementById('round-container').style.display = 'none';
    document.getElementById('final-results').style.display = 'block';
    
    const averageScore = Math.round(totalScore / 5);
    const maxPossibleScore = 500; // 5 rondas × 100 puntos máximo
    
    document.getElementById('final-score').innerHTML = `
        <p>Puntaje Total: <strong>${totalScore}/${maxPossibleScore}</strong></p>
        <p>Promedio por Ronda: <strong>${averageScore}/100</strong></p>
    `;
    
    let performanceMessage = '';
    let messageClass = '';
    
    if (averageScore >= 90) {
        performanceMessage = '¡Excelente! Dominas perfectamente la conjugación en presente turco.';
        messageClass = 'excellent';
    } else if (averageScore >= 70) {
        performanceMessage = '¡Muy bien! Tienes un buen manejo de la conjugación turca.';
        messageClass = 'good';
    } else if (averageScore >= 50) {
        performanceMessage = 'Bien, pero necesitas practicar más las terminaciones.';
        messageClass = 'average';
    } else {
        performanceMessage = 'Necesitas repasar las reglas de conjugación en presente.';
        messageClass = 'needs-improvement';
    }
    
    document.getElementById('performance-message').innerHTML = `
        <div class="performance ${messageClass}">${performanceMessage}</div>
    `;
}

function resetGame() {
    currentRound = 1;
    totalScore = 0;
    roundScores = [];
    
    // Mostrar container principal y ocultar resultados finales
    document.getElementById('round-container').style.display = 'block';
    document.getElementById('final-results').style.display = 'none';
    
    // Resetear puntajes en pantalla
    document.getElementById('total-score').textContent = '0';
    
    // Cargar primera ronda
    loadRound(1);
}

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    loadRound(1);
});