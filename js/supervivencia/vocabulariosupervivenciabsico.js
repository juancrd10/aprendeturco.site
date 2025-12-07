// Estado del juego de vocabulario
const vocabGameState = {
    round: 1,
    totalRounds: 5,
    score: 0,
    roundsCompleted: 0,
    vocabSets: [
        // Ronda 1: Vocabulario de supervivencia básico
        {
            title: "Vocabulario de Supervivencia Básico",
            questions: [
                { id: 'help', prompt: 'Para pedir ayuda', answer: 'yardım',  },
                { id: 'restaurant', prompt: 'Lugar donde comes', answer: 'restoran',  },
                { id: 'bus', prompt: 'Transporte público', answer: 'otobüs', }
            ]
        },
        // Ronda 2: Números y tiempo
        {
            title: "Números y Tiempo",
            questions: [
                { id: 'one', prompt: 'Número uno', answer: 'bir',  },
                { id: 'today', prompt: 'Hoy', answer: 'bugün',  },
                { id: 'hour', prompt: 'Hora', answer: 'saat',  }
            ]
        },
        // Ronda 3: Comida y bebida
        {
            title: "Comida y Bebida",
            questions: [
                { id: 'water', prompt: 'Agua', answer: 'su',  },
                { id: 'bread', prompt: 'Pan', answer: 'ekmek', },
                { id: 'tea', prompt: 'Té', answer: 'çay',  }
            ]
        },
        // Ronda 4: Lugares y direcciones
        {
            title: "Lugares y Direcciones",
            questions: [
                { id: 'hotel', prompt: 'Hotel', answer: 'otel',  },
                { id: 'left', prompt: 'Izquierda', answer: 'sol',  },
                { id: 'right', prompt: 'Derecha', answer: 'sağ',  }
            ]
        },
        // Ronda 5: Expresiones útiles
        {
            title: "Expresiones Útiles",
            questions: [
                { id: 'yes', prompt: 'Sí', answer: 'evet',  },
                { id: 'no', prompt: 'No', answer: 'hayır', },
                { id: 'thanks', prompt: 'Gracias', answer: 'teşekkürler', }
            ]
        }
    ]
};

function initVocabularyGame() {
    // Reiniciar juego completo
    vocabGameState.round = 1;
    vocabGameState.score = 0;
    vocabGameState.roundsCompleted = 0;
    
    startVocabRound();
}

function startVocabRound() {
    const currentSet = vocabGameState.vocabSets[vocabGameState.round - 1];
    
    // Actualizar título de la ronda
    const titleElement = document.querySelector('.activity h5');
    if (titleElement) {
        titleElement.textContent = `Ronda ${vocabGameState.round}/${vocabGameState.totalRounds}: ${currentSet.title}`;
    }
    
    // Generar preguntas dinámicamente
    const questionsContainer = document.getElementById('vocab-questions');
    questionsContainer.innerHTML = '';
    
    currentSet.questions.forEach(q => {
        const questionP = document.createElement('p');
        questionP.innerHTML = `${q.prompt}: <input type="text" id="${q.id}" ">`;
        questionsContainer.appendChild(questionP);
    });
    
    // Limpiar resultado
    document.getElementById('vocab-result').innerHTML = '';
    
    updateVocabInfo();
}

function updateVocabInfo() {
    const infoHTML = `
        <div class="vocab-game-info">
            <div class="vocab-info-item">
                <span class="vocab-info-label">🎯 Ronda:</span>
                <span class="vocab-info-value">${vocabGameState.round}/${vocabGameState.totalRounds}</span>
            </div>
            <div class="vocab-info-item">
                <span class="vocab-info-label">⭐ Puntos:</span>
                <span class="vocab-info-value">${vocabGameState.score}</span>
            </div>
            <div class="vocab-info-item">
                <span class="vocab-info-label">✅ Rondas Completadas:</span>
                <span class="vocab-info-value">${vocabGameState.roundsCompleted}/${vocabGameState.totalRounds}</span>
            </div>
        </div>
    `;
    
    let infoDiv = document.getElementById('vocab-game-info');
    if (!infoDiv) {
        infoDiv = document.createElement('div');
        infoDiv.id = 'vocab-game-info';
        document.querySelector('.activity').insertAdjacentElement('afterbegin', infoDiv);
    }
    infoDiv.innerHTML = infoHTML;
}

function checkVocabulary() {
    const currentSet = vocabGameState.vocabSets[vocabGameState.round - 1];
    let correct = 0;
    const total = currentSet.questions.length;
    
    // Verificar respuestas
    currentSet.questions.forEach(q => {
        const userAnswer = document.getElementById(q.id).value.toLowerCase().trim();
        const correctAnswer = q.answer.toLowerCase();
        
        if (userAnswer === correctAnswer) {
            correct++;
        }
    });
    
    // Calcular puntos
    const pointsPerCorrect = 100;
    const roundPoints = correct * pointsPerCorrect;
    
    // Bonus por respuestas perfectas
    let bonus = 0;
    if (correct === total) {
        bonus = 150;
        vocabGameState.roundsCompleted++;
    }
    
    vocabGameState.score += roundPoints + bonus;
    
    const result = document.getElementById('vocab-result');
    
    if (correct === total) {
        // Ronda perfecta
        if (vocabGameState.round < vocabGameState.totalRounds) {
            result.innerHTML = `
                <div class="result correct final">
                    🎉 ¡Perfecto! ${correct}/${total} correctas<br>
                    Puntos: +${roundPoints} + Bonus: +${bonus}<br>
                    Total: ${vocabGameState.score} puntos<br>
                    <button onclick="nextVocabRound()" class="next-round-btn">Siguiente Ronda ➡️</button>
                </div>
            `;
        } else {
            // Última ronda completada
            endVocabGame(true);
        }
    } else {
        // Respuestas incorrectas
        const penalty = (total - correct) * 20;
        vocabGameState.score = Math.max(0, vocabGameState.score - penalty);
        
        result.innerHTML = `
            <div class="result incorrect">
                Tienes ${correct}/${total} correctas<br>
                Puntos ganados: +${roundPoints}<br>
                Penalización: -${penalty}<br>
                Total: ${vocabGameState.score} puntos<br>
                <button onclick="retryVocabRound()" class="retry-btn">🔄 Reintentar Ronda</button>
                ${vocabGameState.round < vocabGameState.totalRounds ? 
                    '<button onclick="nextVocabRound()" class="next-round-btn">Saltar Ronda ➡️</button>' : 
                    '<button onclick="endVocabGame(false)" class="next-round-btn">Ver Resultado Final</button>'}
            </div>
        `;
    }
    
    updateVocabInfo();
}

function retryVocabRound() {
    // Limpiar inputs
    const currentSet = vocabGameState.vocabSets[vocabGameState.round - 1];
    currentSet.questions.forEach(q => {
        const input = document.getElementById(q.id);
        if (input) input.value = '';
    });
    
    document.getElementById('vocab-result').innerHTML = '';
}

function nextVocabRound() {
    if (vocabGameState.round < vocabGameState.totalRounds) {
        vocabGameState.round++;
        startVocabRound();
    } else {
        endVocabGame(false);
    }
}

function endVocabGame(perfect) {
    let performance = '';
    let emoji = '';
    
    if (vocabGameState.score >= 2000) {
        performance = '¡MAESTRO DEL VOCABULARIO! 🏆';
        emoji = '🌟';
    } else if (vocabGameState.score >= 1500) {
        performance = '¡Excelente trabajo! 👏';
        emoji = '⭐';
    } else if (vocabGameState.score >= 1000) {
        performance = '¡Bien hecho! 👍';
        emoji = '✨';
    } else if (vocabGameState.score >= 500) {
        performance = '¡Buen intento! 💪';
        emoji = '📚';
    } else {
        performance = '¡Sigue practicando! 📖';
        emoji = '🎯';
    }
    
    const result = document.getElementById('vocab-result');
    result.innerHTML = `
        <div class="result ${perfect ? 'correct' : 'info'} final">
            ${emoji} ${performance} ${emoji}<br><br>
            <strong>Puntuación Final: ${vocabGameState.score} puntos</strong><br>
            Rondas perfectas: ${vocabGameState.roundsCompleted}/${vocabGameState.totalRounds}<br>
            Porcentaje: ${Math.round((vocabGameState.roundsCompleted / vocabGameState.totalRounds) * 100)}%<br><br>
            <button onclick="initVocabularyGame()" class="next-round-btn">🔄 Jugar de Nuevo</button>
        </div>
    `;
}

// Inicializar el juego cuando cargue la página
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('vocab-questions')) {
        initVocabularyGame();
    }
});