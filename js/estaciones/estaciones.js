      // Questions Database
        const questions = {
            easy: [
                { q: "¿Cómo se dice 'Primavera' en turco?", options: ["İlkbahar", "Yaz", "Sonbahar", "Kış"], correct: 0 },
                { q: "¿Qué estación es 'Yaz'?", options: ["Verano", "Invierno", "Primavera", "Otoño"], correct: 0 },
                { q: "¿Cómo se dice 'Invierno' en turco?", options: ["Kış", "Yaz", "İlkbahar", "Sonbahar"], correct: 0 },
                { q: "¿Qué significa 'Sonbahar'?", options: ["Otoño", "Verano", "Primavera", "Invierno"], correct: 0 },
                { q: "¿Cómo se dice 'Sol' en turco?", options: ["Güneş", "Kar", "Yağmur", "Rüzgar"], correct: 0 },
                { q: "¿Qué significa 'Kar'?", options: ["Nieve", "Lluvia", "Sol", "Viento"], correct: 0 },
                { q: "¿Cómo se dice 'Calor' en turco?", options: ["Sıcak", "Soğuk", "Hava", "Mevsim"], correct: 0 }
            ],
            medium: [
                { q: "¿Qué palabra turca significa literalmente 'primera primavera'?", options: ["İlkbahar", "Sonbahar", "Yaz", "Kış"], correct: 0 },
                { q: "En turco, ¿qué estación tiene el nombre más corto?", options: ["Yaz", "Kış", "İlkbahar", "Sonbahar"], correct: 0 },
                { q: "¿Cómo se dice 'Flor' en turco?", options: ["Çiçek", "Yaprak", "Kar", "Güneş"], correct: 0 },
                { q: "¿Qué significa 'Yağmur'?", options: ["Lluvia", "Nieve", "Viento", "Clima"], correct: 0 },
                { q: "¿Cómo se dice 'Hoja' en turco?", options: ["Yaprak", "Çiçek", "Rüzgar", "Hava"], correct: 0 },
                { q: "¿Qué palabra turca significa 'Estación' (temporada)?", options: ["Mevsim", "Hava", "Soğuk", "Sıcak"], correct: 0 },
                { q: "¿Cómo se dice 'Viento' en turco?", options: ["Rüzgar", "Yağmur", "Kar", "Güneş"], correct: 0 }
            ],
            hard: [
                { q: "¿Qué significa la palabra 'Sonbahar' literalmente?", options: ["Última primavera", "Primera nieve", "Viento frío", "Lluvia de otoño"], correct: 0 },
                { q: "¿Qué estación se celebra en Turquía con la fiesta de Nevruz (21 de marzo)?", options: ["İlkbahar", "Yaz", "Sonbahar", "Kış"], correct: 0 },
                { q: "¿Qué palabra turca combina 'son' (último) y 'bahar' (primavera)?", options: ["Sonbahar", "İlkbahar", "Kış", "Yaz"], correct: 0 },
                { q: "¿Cómo se diría 'en verano' en turco?", options: ["Yazın", "Kışın", "İlkbaharda", "Sonbaharda"], correct: 0 },
                { q: "¿Qué parte de 'İlkbahar' significa 'primero'?", options: ["İlk", "Bahar", "İlkba", "Har"], correct: 0 },
                { q: "¿Qué región de Turquía tiene los inviernos más duros?", options: ["Este", "Oeste", "Sur", "Costa"], correct: 0 },
                { q: "¿Qué dos mares disfrutan los turcos en verano?", options: ["Mediterráneo y Egeo", "Negro y Caspio", "Rojo y Muerto", "Adriático y Jónico"], correct: 0 }
            ]
        };

        // Game State
        let gameState = {
            difficulty: null,
            currentQuestion: 0,
            score: 0,
            streak: 0,
            maxStreak: 0,
            correctAnswers: 0,
            answered: false,
            questionSet: []
        };

        const pointsPerDifficulty = {
            easy: 10,
            medium: 20,
            hard: 30
        };

        function selectDifficulty(difficulty) {
            // Remove selection from all cards
            document.querySelectorAll('.difficulty-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selection to clicked card
            event.target.closest('.difficulty-card').classList.add('selected');
            
            gameState.difficulty = difficulty;
            document.getElementById('start-btn').disabled = false;
        }

        function startGame() {
            if (!gameState.difficulty) return;

            // Shuffle questions
            gameState.questionSet = shuffleArray([...questions[gameState.difficulty]]).slice(0, 5);
            gameState.currentQuestion = 0;
            gameState.score = 0;
            gameState.streak = 0;
            gameState.maxStreak = 0;
            gameState.correctAnswers = 0;
            gameState.answered = false;

            // Show game screen
            document.getElementById('difficulty-screen').style.display = 'none';
            document.getElementById('game-screen').style.display = 'block';
            document.getElementById('results-screen').style.display = 'none';

            // Update difficulty badge
            const badge = document.getElementById('current-difficulty');
            const icons = { easy: '🟢', medium: '🟡', hard: '🔴' };
            const names = { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' };
            badge.className = `difficulty-badge ${gameState.difficulty}`;
            badge.textContent = `${icons[gameState.difficulty]} ${names[gameState.difficulty]}`;

            loadQuestion();
        }

        function loadQuestion() {
            if (gameState.currentQuestion >= gameState.questionSet.length) {
                showResults();
                return;
            }

            const question = gameState.questionSet[gameState.currentQuestion];
            gameState.answered = false;

            // Update progress
            const progress = ((gameState.currentQuestion + 1) / gameState.questionSet.length) * 100;
            document.getElementById('progress-fill').style.width = progress + '%';
            document.getElementById('progress-label').textContent = `Pregunta ${gameState.currentQuestion + 1} de ${gameState.questionSet.length}`;

            // Update question
            document.getElementById('question-number').textContent = `Pregunta ${gameState.currentQuestion + 1}`;
            document.getElementById('question-text').textContent = question.q;

            // Update options
            const optionsContainer = document.getElementById('options-container');
            optionsContainer.innerHTML = '';
            const letters = ['A', 'B', 'C', 'D'];
            
            question.options.forEach((option, index) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerHTML = `<span class="option-letter">${letters[index]}</span><span>${option}</span>`;
                btn.onclick = () => checkAnswer(index);
                optionsContainer.appendChild(btn);
            });

            // Clear feedback
            document.getElementById('feedback-container').innerHTML = '';
            document.getElementById('next-btn').style.display = 'none';

            // Update stats
            updateStats();
        }

        function checkAnswer(selected) {
            if (gameState.answered) return;
            gameState.answered = true;

            const question = gameState.questionSet[gameState.currentQuestion];
            const isCorrect = selected === question.correct;
            const options = document.querySelectorAll('.option-btn');

            // Disable all options
            options.forEach(btn => btn.disabled = true);

            // Mark correct and incorrect
            options[question.correct].classList.add('correct');
            if (!isCorrect) {
                options[selected].classList.add('incorrect');
            }

            // Update score and stats
            if (isCorrect) {
                const points = pointsPerDifficulty[gameState.difficulty];
                const bonusPoints = Math.floor(points * (gameState.streak * 0.1));
                gameState.score += points + bonusPoints;
                gameState.streak++;
                gameState.correctAnswers++;
                
                if (gameState.streak > gameState.maxStreak) {
                    gameState.maxStreak = gameState.streak;
                }

                showFeedback(true, bonusPoints);
            } else {
                gameState.streak = 0;
                showFeedback(false);
            }

            updateStats();
            document.getElementById('next-btn').style.display = 'block';
        }

        function showFeedback(isCorrect, bonusPoints = 0) {
            const container = document.getElementById('feedback-container');
            const feedback = document.createElement('div');
            feedback.className = `feedback-message ${isCorrect ? 'correct' : 'incorrect'}`;
            
            if (isCorrect) {
                const messages = [
                    '¡Excelente! 🎉',
                    '¡Perfecto! ⭐',
                    '¡Muy bien! 👏',
                    '¡Correcto! ✨',
                    '¡Genial! 🌟'
                ];
                let message = messages[Math.floor(Math.random() * messages.length)];
                if (bonusPoints > 0) {
                    message += ` +${bonusPoints} puntos de bonus por racha!`;
                }
                feedback.textContent = message;
            } else {
                const messages = [
                    '¡Casi! Sigue intentando 💪',
                    'No te rindas, ¡puedes hacerlo! 🌈',
                    'La próxima será mejor 🎯',
                    '¡Aprende del error! 📚',
                    'Inténtalo de nuevo 🔄'
                ];
                feedback.textContent = messages[Math.floor(Math.random() * messages.length)];
            }
            
            container.innerHTML = '';
            container.appendChild(feedback);
        }

        function updateStats() {
            document.getElementById('score-display').textContent = gameState.score;
            document.getElementById('streak-display').textContent = gameState.streak + '🔥';
            document.getElementById('correct-display').textContent = `${gameState.correctAnswers}/${gameState.questionSet.length}`;
        }

        function nextQuestion() {
            gameState.currentQuestion++;
            loadQuestion();
        }

        function showResults() {
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('results-screen').style.display = 'block';

            const totalQuestions = gameState.questionSet.length;
            const accuracy = Math.round((gameState.correctAnswers / totalQuestions) * 100);

            // Results icon based on performance
            let icon = '';
            let message = '';
            if (accuracy === 100) {
                icon = '🏆';
                message = '¡Perfecto! ¡Eres un maestro de las estaciones turcas!';
            } else if (accuracy >= 80) {
                icon = '⭐';
                message = '¡Excelente trabajo! ¡Casi perfecto!';
            } else if (accuracy >= 60) {
                icon = '👍';
                message = '¡Bien hecho! Sigue practicando para mejorar.';
            } else if (accuracy >= 40) {
                icon = '📚';
                message = 'Buen intento. ¡Sigue estudiando y lo lograrás!';
            } else {
                icon = '💪';
                message = '¡No te rindas! La práctica hace al maestro.';
            }

            document.getElementById('results-icon').textContent = icon;
            document.getElementById('final-score').textContent = gameState.score + ' puntos';
            document.getElementById('final-correct').textContent = gameState.correctAnswers + '/' + totalQuestions;
            document.getElementById('final-accuracy').textContent = accuracy + '%';
            document.getElementById('final-streak').textContent = gameState.maxStreak + '🔥';
            document.getElementById('performance-message').textContent = message;
        }

        function resetGame() {
            // Reset to difficulty selection
            document.getElementById('difficulty-screen').style.display = 'block';
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('results-screen').style.display = 'none';

            // Clear selection
            document.querySelectorAll('.difficulty-card').forEach(card => {
                card.classList.remove('selected');
            });

            // Reset game state
            gameState = {
                difficulty: null,
                currentQuestion: 0,
                score: 0,
                streak: 0,
                maxStreak: 0,
                correctAnswers: 0,
                answered: false,
                questionSet: []
            };

            document.getElementById('start-btn').disabled = true;
        }

        function shuffleArray(array) {
            const newArray = [...array];
            for (let i = newArray.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
            }
            return newArray;
        }