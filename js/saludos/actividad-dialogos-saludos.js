        // Base de datos de diálogos
        const dialogQuestions = [
            {
                question: 'A: "Merhaba, nasılsın?" <br> B: ?',
                options: [
                    { text: "İyiyim, teşekkürler", correct: true, translation: "Estoy bien, gracias" },
                    { text: "Hoşçakal", correct: false, translation: "Adiós" },
                    { text: "Günaydın", correct: false, translation: "Buenos días" }
                ]
            },
            {
                question: 'A: "Adın ne?" <br> B: ?',
                options: [
                    { text: "Benim adım...", correct: true, translation: "Mi nombre es..." },
                    { text: "Kaç yaşındasın?", correct: false, translation: "¿Cuántos años tienes?" },
                    { text: "Nerede oturuyorsun?", correct: false, translation: "¿Dónde vives?" }
                ]
            },
            {
                question: 'A: "Teşekkürler!" <br> B: ?',
                options: [
                    { text: "Görüşürüz", correct: false, translation: "Nos vemos" },
                    { text: "Rica ederim", correct: true, translation: "De nada" },
                    { text: "Merhaba", correct: false, translation: "Hola" }
                ]
            },
            {
                question: 'A: "İyi akşamlar!" <br> B: ?',
                options: [
                    { text: "İyi geceler", correct: false, translation: "Buenas noches" },
                    { text: "İyi akşamlar", correct: true, translation: "Buenas tardes" },
                    { text: "İyi sabahlar", correct: false, translation: "Buenos días" }
                ]
            },
            {
                question: 'A: "Nasıl gidiyor?" <br> B: ?',
                options: [
                    { text: "İyi gidiyor", correct: true, translation: "Va bien" },
                    { text: "Ben gidiyorum", correct: false, translation: "Me voy" },
                    { text: "Nereye gidiyorsun?", correct: false, translation: "¿Dónde vas?" }
                ]
            },
            {
                question: 'A: "Özür dilerim!" <br> B: ?',
                options: [
                    { text: "Teşekkürler", correct: false, translation: "Gracias" },
                    { text: "Sorun değil", correct: true, translation: "No hay problema" },
                    { text: "İyi günler", correct: false, translation: "Buen día" }
                ]
            },
            {
                question: 'A: "Kahve içer misin?" <br> B: ?',
                options: [
                    { text: "Evet, lütfen", correct: true, translation: "Sí, por favor" },
                    { text: "Kahve nerede?", correct: false, translation: "¿Dónde está el café?" },
                    { text: "Ben çay severim", correct: false, translation: "Me gusta el té" }
                ]
            },
            {
                question: 'A: "Görüşmek üzere!" <br> B: ?',
                options: [
                    { text: "Merhaba", correct: false, translation: "Hola" },
                    { text: "Hoş geldin", correct: false, translation: "Bienvenido" },
                    { text: "Görüşürüz!", correct: true, translation: "¡Nos vemos!" }
                ]
            }
        ];

        let currentRound = 0;
        let score = 0;
        let selectedOption = null;
        let gameFinished = false;

        function initGame() {
            currentRound = 0;
            score = 0;
            gameFinished = false;
            selectedOption = null;
            updateStats();
            loadQuestion();
        }

        function updateStats() {
            document.getElementById('current-round').textContent = currentRound + 1;
            document.getElementById('score').textContent = score;
            document.getElementById('total-rounds').textContent = dialogQuestions.length;
        }

        function loadQuestion() {
            if (currentRound >= dialogQuestions.length) {
                showFinalScore();
                return;
            }

            const question = dialogQuestions[currentRound];
            
            // Actualizar la pregunta
            document.getElementById('dialog-question').innerHTML = question.question;
            
            // Generar opciones
            const optionsContainer = document.getElementById('options-container');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionBtn = document.createElement('button');
                optionBtn.className = 'option-btn';
                optionBtn.textContent = option.text;
                optionBtn.onclick = () => selectOption(index, optionBtn);
                optionsContainer.appendChild(optionBtn);
            });
            
            // Resetear estado
            selectedOption = null;
            document.getElementById('check-btn').disabled = true;
            document.getElementById('result-container').innerHTML = '';
        }

        function selectOption(index, buttonElement) {
            // Remover selección anterior
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.classList.remove('selected');
            });
            
            // Seleccionar nueva opción
            buttonElement.classList.add('selected');
            selectedOption = index;
            document.getElementById('check-btn').disabled = false;
        }

        function checkAnswer() {
            if (selectedOption === null) return;
            
            const question = dialogQuestions[currentRound];
            const isCorrect = question.options[selectedOption].correct;
            const buttons = document.querySelectorAll('.option-btn');
            
            // Mostrar respuestas correctas e incorrectas
            buttons.forEach((btn, index) => {
                btn.onclick = null; // Deshabilitar clicks
                if (question.options[index].correct) {
                    btn.classList.add('correct');
                } else if (index === selectedOption && !isCorrect) {
                    btn.classList.add('incorrect');
                }
            });
            
            // Mostrar resultado
            const resultContainer = document.getElementById('result-container');
            const resultDiv = document.createElement('div');
            resultDiv.className = `result ${isCorrect ? 'correct' : 'incorrect'}`;
            
            if (isCorrect) {
                score += 10;
                resultDiv.innerHTML = `
                    <strong>¡Correcto! 🎉</strong><br>
                    <em>Traducción: ${question.options[selectedOption].translation}</em>
                `;
            } else {
                const correctAnswer = question.options.find(opt => opt.correct);
                resultDiv.innerHTML = `
                    <strong>Incorrecto ❌</strong><br>
                    <em>Respuesta correcta: "${correctAnswer.text}" (${correctAnswer.translation})</em><br>
                    <em>Tu respuesta: "${question.options[selectedOption].text}" (${question.options[selectedOption].translation})</em>
                `;
            }
            
            // Añadir botón "Siguiente"
            if (currentRound < dialogQuestions.length - 1) {
                const nextBtn = document.createElement('button');
                nextBtn.className = 'next-btn';
                nextBtn.textContent = 'Siguiente Ronda';
                nextBtn.onclick = nextRound;
                resultDiv.appendChild(nextBtn);
            } else {
                const finalBtn = document.createElement('button');
                finalBtn.className = 'next-btn';
                finalBtn.textContent = 'Ver Resultado Final';
                finalBtn.onclick = showFinalScore;
                resultDiv.appendChild(finalBtn);
            }
            
            resultContainer.appendChild(resultDiv);
            
            // Deshabilitar botón de verificar
            document.getElementById('check-btn').disabled = true;
            
            updateStats();
        }

        function nextRound() {
            currentRound++;
            loadQuestion();
        }

        function showFinalScore() {
            const gameContainer = document.getElementById('game-container');
            gameContainer.style.display = 'none';
            
            const finalContainer = document.getElementById('final-score-container');
            finalContainer.style.display = 'block';
            
            const percentage = Math.round((score / (dialogQuestions.length * 10)) * 100);
            let message = '';
            let emoji = '';
            
            if (percentage >= 90) {
                message = '¡Excelente! Dominas muy bien los diálogos básicos en turco.';
                emoji = '🏆';
            } else if (percentage >= 70) {
                message = '¡Muy bien! Tienes un buen conocimiento de los diálogos en turco.';
                emoji = '🥈';
            } else if (percentage >= 50) {
                message = 'Bien hecho. Sigue practicando para mejorar aún más.';
                emoji = '🥉';
            } else {
                message = 'Sigue practicando. ¡La práctica hace al maestro!';
                emoji = '📚';
            }
            
            finalContainer.innerHTML = `
                <div class="final-score">
                    <h2>${emoji} ¡Juego Completado! ${emoji}</h2>
                    <div style="font-size: 48px; margin: 20px 0;">${score}</div>
                    <div style="font-size: 18px;">de ${dialogQuestions.length * 10} puntos posibles</div>
                    <div style="font-size: 24px; margin: 15px 0;">${percentage}%</div>
                    <p style="font-size: 18px; margin-top: 20px;">${message}</p>
                    <button class="restart-btn" onclick="restartGame()">
                        🔄 Jugar de Nuevo
                    </button>
                </div>
            `;
        }

        function restartGame() {
            document.getElementById('game-container').style.display = 'block';
            document.getElementById('final-score-container').style.display = 'none';
            initGame();
        }

        // Inicializar el juego al cargar la página
        window.onload = function() {
            initGame();
        };