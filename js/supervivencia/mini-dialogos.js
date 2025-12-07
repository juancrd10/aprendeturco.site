// Sistema de juego de diálogos mejorado
const dialogueGame = {
    currentRound: 1,
    totalRounds: 6,
    score: 0,
    streak: 0,
    maxStreak: 0,
    usedDialogues: [],
    currentDialogue: null,
    answered: false,
    
    allDialogues: [
        {
            id: 1,
            personA: "Hastane nerede?",
            personB: "Sağa dön, sonra ___ git.",
            correctAnswer: "düz",
            type: "input",
            hint: "Significa 'recto' o 'derecho'",
            translation: "A: ¿Dónde está el hospital? | B: Gira a la derecha, luego ve ___"
        },
        {
            id: 2,
            personA: "Bu kaç para?",
            personB: "Bu çok ___.",
            correctAnswer: "pahalı",
            options: ["pahalı", "ucuz", "güzel"],
            type: "select",
            hint: "¿Es caro o barato?",
            translation: "A: ¿Cuánto cuesta esto? | B: Esto es muy ___"
        },
        {
            id: 3,
            personA: "Merhaba! Nasılsın?",
            personB: "İyiyim, ___!",
            correctAnswer: "teşekkürler",
            options: ["teşekkürler", "güle güle", "hoşça kal"],
            type: "select",
            hint: "¿Cómo agradeces?",
            translation: "A: ¡Hola! ¿Cómo estás? | B: Estoy bien, ___"
        },
        {
            id: 4,
            personA: "Affedersiniz, tuvalet nerede?",
            personB: "___ git, sonra sola dön.",
            correctAnswer: "ileri",
            type: "input",
            hint: "Significa 'adelante' o 'hacia adelante'",
            translation: "A: Disculpe, ¿dónde está el baño? | B: Ve ___, luego gira a la izquierda"
        },
        {
            id: 5,
            personA: "Türkçe konuşuyor musun?",
            personB: "Evet, ___ konuşuyorum.",
            correctAnswer: "biraz",
            options: ["biraz", "çok", "hiç"],
            type: "select",
            hint: "¿Un poco, mucho o nada?",
            translation: "A: ¿Hablas turco? | B: Sí, hablo ___"
        },
        {
            id: 6,
            personA: "Kahve ister misin?",
            personB: "Hayır, ___, ben çay içerim.",
            correctAnswer: "sağol",
            type: "input",
            hint: "Forma informal de agradecer",
            translation: "A: ¿Quieres café? | B: No, ___, yo tomo té"
        },
        {
            id: 7,
            personA: "Restoran saat kaçta açılıyor?",
            personB: "Saat ___ açılıyor.",
            correctAnswer: "dokuz",
            options: ["sekiz", "dokuz", "on"],
            type: "select",
            hint: "¿A qué hora abre? (8, 9 o 10)",
            translation: "A: ¿A qué hora abre el restaurante? | B: Abre a las ___"
        },
        {
            id: 8,
            personA: "Bu yer çok güzel!",
            personB: "Evet, burası ___.",
            correctAnswer: "harika",
            type: "input",
            hint: "Significa 'maravilloso' o 'fantástico'",
            translation: "A: ¡Este lugar es muy bonito! | B: Sí, aquí es ___"
        },
        {
            id: 9,
            personA: "Otobüs durağı yakın mı?",
            personB: "___, çok yakın.",
            correctAnswer: "evet",
            options: ["evet", "hayır", "belki"],
            type: "select",
            hint: "Respuesta afirmativa",
            translation: "A: ¿Está cerca la parada de autobús? | B: ___, muy cerca"
        },
        {
            id: 10,
            personA: "Adın ne?",
            personB: "Benim ___ Ahmet.",
            correctAnswer: "adım",
            type: "input",
            hint: "Significa 'mi nombre'",
            translation: "A: ¿Cómo te llamas? | B: Mi ___ es Ahmet"
        },
        {
            id: 11,
            personA: "Hava bugün nasıl?",
            personB: "Bugün hava ___.",
            correctAnswer: "güzel",
            options: ["güzel", "yağmurlu", "soğuk"],
            type: "select",
            hint: "¿Cómo está el clima?",
            translation: "A: ¿Cómo está el clima hoy? | B: Hoy el clima está ___"
        },
        {
            id: 12,
            personA: "Bu kitap kaç lira?",
            personB: "Bu kitap ___ lira.",
            correctAnswer: "yirmi",
            type: "input",
            hint: "Número: veinte",
            translation: "A: ¿Cuántas liras cuesta este libro? | B: Este libro cuesta ___ liras"
        }
    ],
    
    init() {
        this.currentRound = 1;
        this.score = 0;
        this.streak = 0;
        this.maxStreak = 0;
        this.usedDialogues = [];
        this.answered = false;
        this.updateUI();
        this.startNewRound();
    },
    
    startNewRound() {
        this.answered = false;
        this.hideNextButton();
        this.showCheckButton();
        
        // Obtener diálogos disponibles
        const availableDialogues = this.allDialogues.filter(
            d => !this.usedDialogues.includes(d.id)
        );
        
        // Si no hay suficientes diálogos, reiniciar pool
        if (availableDialogues.length === 0) {
            this.usedDialogues = [];
            availableDialogues.push(...this.allDialogues);
        }
        
        // Seleccionar diálogo aleatorio
        const randomIndex = Math.floor(Math.random() * availableDialogues.length);
        this.currentDialogue = availableDialogues[randomIndex];
        this.usedDialogues.push(this.currentDialogue.id);
        
        this.renderDialogue();
        document.getElementById('dialogues-result').innerHTML = 
            '<div class="result info">Lee el diálogo y completa la respuesta correcta.</div>';
    },
    
    renderDialogue() {
        const container = document.getElementById('dialogue-container');
        container.innerHTML = '';
        
        // Crear diálogo A
        const dialogueA = document.createElement('div');
        dialogueA.className = 'dialogue';
        dialogueA.innerHTML = `<p><strong>A:</strong> "${this.currentDialogue.personA}"</p>`;
        container.appendChild(dialogueA);
        
        // Crear diálogo B con input
        const dialogueB = document.createElement('div');
        dialogueB.className = 'dialogue';
        dialogueB.innerHTML = `<p><strong>B:</strong> "${this.currentDialogue.personB}"</p>`;
        
        if (this.currentDialogue.type === 'input') {
            const input = document.createElement('input');
            input.type = 'text';
            input.id = 'dialogue-answer';
            input.placeholder = 'Escribe tu respuesta...';
            input.style.width = '100%';
            input.style.marginTop = '10px';
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !this.answered) {
                    this.checkAnswer();
                }
            });
            dialogueB.appendChild(input);
        } else {
            const select = document.createElement('select');
            select.id = 'dialogue-answer';
            select.style.width = '100%';
            select.style.marginTop = '10px';
            
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = 'Selecciona una opción...';
            select.appendChild(defaultOption);
            
            this.currentDialogue.options.forEach(option => {
                const opt = document.createElement('option');
                opt.value = option;
                opt.textContent = option;
                select.appendChild(opt);
            });
            
            dialogueB.appendChild(select);
        }
        
        container.appendChild(dialogueB);
        
        // Añadir pista y traducción
        const hintDiv = document.createElement('div');
        hintDiv.style.marginTop = '15px';
        hintDiv.style.padding = '10px';
        hintDiv.style.backgroundColor = '#fff3cd';
        hintDiv.style.borderRadius = '8px';
        hintDiv.style.fontSize = '0.9rem';
        hintDiv.innerHTML = `
            <p style="margin: 5px 0;"><strong>💡 Pista:</strong> ${this.currentDialogue.hint}</p>
            <p style="margin: 5px 0; color: #666;"><strong>📝 Traducción:</strong> ${this.currentDialogue.translation}</p>
        `;
        container.appendChild(hintDiv);
    },
    
    checkAnswer() {
        if (this.answered) return;
        
        const answerElement = document.getElementById('dialogue-answer');
        const userAnswer = answerElement.value.toLowerCase().trim();
        
        if (!userAnswer) {
            document.getElementById('dialogues-result').innerHTML = 
                '<div class="result info">Por favor, ingresa o selecciona una respuesta.</div>';
            return;
        }
        
        this.answered = true;
        this.hideCheckButton();
        
        const correct = userAnswer === this.currentDialogue.correctAnswer.toLowerCase();
        
        if (correct) {
            this.streak++;
            this.maxStreak = Math.max(this.maxStreak, this.streak);
            
            let points = 15;
            if (this.streak >= 3) points += 10; // Bonus por racha
            
            this.score += points;
            
            let message = `¡Correcto! +${points} puntos`;
            if (this.streak >= 3) {
                message += ` (Racha de ${this.streak}! +10 bonus)`;
            }
            
            document.getElementById('dialogues-result').innerHTML = 
                `<div class="result correct">${message}</div>`;
            
            answerElement.style.borderColor = '#27ae60';
            answerElement.style.backgroundColor = '#d5f4e6';
        } else {
            this.streak = 0;
            
            document.getElementById('dialogues-result').innerHTML = 
                `<div class="result incorrect">
                    Incorrecto. La respuesta correcta es: <strong>${this.currentDialogue.correctAnswer}</strong>
                </div>`;
            
            answerElement.style.borderColor = '#e74c3c';
            answerElement.style.backgroundColor = '#fadbd8';
        }
        
        answerElement.disabled = true;
        this.updateUI();
        
        if (this.currentRound < this.totalRounds) {
            this.showNextButton();
        } else {
            this.gameComplete();
        }
    },
    
    nextRound() {
        if (!this.answered) return;
        
        this.currentRound++;
        this.updateUI();
        this.startNewRound();
    },
    
    gameComplete() {
        const percentage = (this.score / (this.totalRounds * 15)) * 100;
        let grade = '';
        
        if (percentage >= 90) grade = '¡Excelente! 🌟';
        else if (percentage >= 70) grade = '¡Muy bien! 👏';
        else if (percentage >= 50) grade = 'Bien 👍';
        else grade = 'Sigue practicando 📚';
        
        document.getElementById('dialogues-result').innerHTML = 
            `<div class="result correct">
                <h3>¡JUEGO COMPLETADO! 🎉</h3>
                <p style="font-size: 1.2rem; margin: 1rem 0;">Puntuación final: ${this.score} puntos</p>
                <p style="font-size: 1.1rem; margin: 0.5rem 0;">Racha máxima: ${this.maxStreak} 🔥</p>
                <p style="font-size: 1.1rem; margin: 0.5rem 0;">Precisión: ${percentage.toFixed(0)}%</p>
                <p style="font-size: 1.3rem; font-weight: bold; margin: 1rem 0;">${grade}</p>
                <p style="margin-top: 1rem;">¡Has completado todos los diálogos!</p>
            </div>`;
        
        this.hideNextButton();
        this.hideCheckButton();
        
        document.getElementById('dialogue-answer').disabled = true;
    },
    
    showCheckButton() {
        document.getElementById('check-dialogue-btn').style.display = 'inline-block';
    },
    
    hideCheckButton() {
        document.getElementById('check-dialogue-btn').style.display = 'none';
    },
    
    showNextButton() {
        const btn = document.getElementById('next-dialogue-btn');
        btn.style.display = 'inline-block';
        btn.style.animation = 'pulse 1s ease-in-out infinite';
    },
    
    hideNextButton() {
        const btn = document.getElementById('next-dialogue-btn');
        btn.style.display = 'none';
        btn.style.animation = 'none';
    },
    
    updateUI() {
        document.getElementById('dialogue-round').textContent = this.currentRound;
        document.getElementById('dialogue-total').textContent = this.totalRounds;
        document.getElementById('dialogue-score').textContent = this.score;
        document.getElementById('dialogue-streak').textContent = this.streak;
        
        const progress = (this.currentRound / this.totalRounds) * 100;
        document.getElementById('dialogue-progress').style.width = progress + '%';
    }
};

// Funciones globales
function resetDialogueGame() {
    dialogueGame.init();
}

function checkDialogues() {
    // Función obsoleta mantenida por compatibilidad
    dialogueGame.checkAnswer();
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (document.getElementById('dialogue-container')) {
            dialogueGame.init();
        }
    }, 100);
});

// Eliminar el código antiguo de word search
function generateVocabWordSearch() {
    // Esta función ya no se usa
}

function checkVocabWordSearchCompletion() {
    // Esta función ya no se usa
}