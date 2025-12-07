        const questions = [
            {
                context: "Presentación personal",
                sentence: "_____ bir öğrenciyim.",
                translation: "Yo soy un estudiante.",
                correct: "Ben",
                options: ["Ben", "Sen", "O", "Biz"]
            },
            {
                context: "Preguntando a alguien",
                sentence: "_____ nerelisin?",
                translation: "¿Tú de dónde eres?",
                correct: "Sen",
                options: ["Ben", "Sen", "O", "Siz"]
            },
            {
                context: "Hablando de terceros",
                sentence: "_____ bir öğretmen.",
                translation: "Él/Ella es un profesor.",
                correct: "O",
                options: ["Ben", "Sen", "O", "Onlar"]
            },
            {
                context: "Hablando en plural (nosotros)",
                sentence: "_____ Türkçe öğreniyoruz.",
                translation: "Nosotros estamos aprendiendo turco.",
                correct: "Biz",
                options: ["Ben", "Biz", "Siz", "Onlar"]
            },
            {
                context: "Forma de respeto (usted/ustedes)",
                sentence: "_____ ne iş yapıyorsunuz?",
                translation: "¿Usted/Ustedes qué trabajo hace/n?",
                correct: "Siz",
                options: ["Sen", "O", "Siz", "Onlar"]
            },
            {
                context: "Hablando de varias personas",
                sentence: "_____ öğrenciler.",
                translation: "Ellos/Ellas son estudiantes.",
                correct: "Onlar",
                options: ["O", "Biz", "Siz", "Onlar"]
            },
            {
                context: "Describiendo nacionalidad",
                sentence: "_____ İspanyolum.",
                translation: "Yo soy español/a.",
                correct: "Ben",
                options: ["Ben", "Sen", "O", "Biz"]
            },
            {
                context: "Pregunta formal",
                sentence: "_____ bugün nasılsınız?",
                translation: "¿Usted/Ustedes cómo está/n hoy?",
                correct: "Siz",
                options: ["Sen", "Biz", "Siz", "Onlar"]
            }
        ];

        let score = 0;
        let streak = 0;
        let currentRound = 0;
        let currentQuestion = null;

        function startGame() {
            score = 0;
            streak = 0;
            currentRound = 0;
            updateDisplay();
            document.getElementById('welcomeScreen').classList.add('hidden');
            document.getElementById('gameScreen').classList.remove('hidden');
            loadRound();
        }

        function loadRound() {
            if (currentRound >= questions.length) {
                showResults();
                return;
            }

            currentQuestion = questions[currentRound];
            
            updateDisplay();
            renderQuestion();
            renderOptions();
            
            document.getElementById('feedback').classList.add('hidden');
            document.getElementById('nextButtonContainer').classList.add('hidden');
        }

        function renderQuestion() {
            const box = document.getElementById('questionBox');
            const sentence = currentQuestion.sentence.replace('_____', '<span class="blank" id="blank">_____</span>');
            
            box.innerHTML = `
                <h3>📍 ${currentQuestion.context}</h3>
                <div class="sentence">${sentence}</div>
                <div class="translation">${currentQuestion.translation}</div>
            `;
        }

        function renderOptions() {
            const grid = document.getElementById('optionsGrid');
            const shuffled = [...currentQuestion.options].sort(() => Math.random() - 0.5);
            
            grid.innerHTML = '';
            shuffled.forEach(option => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = option;
                btn.onclick = () => selectOption(option, btn);
                grid.appendChild(btn);
            });
        }

        function selectOption(selected, btn) {
            const blankEl = document.getElementById('blank');
            const isCorrect = selected === currentQuestion.correct;
            
            document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
            
            blankEl.textContent = selected;
            blankEl.classList.add('filled');
            blankEl.classList.add(isCorrect ? 'correct' : 'incorrect');
            
            if (isCorrect) {
                score += 10 + (streak * 2);
                streak++;
                showFeedback(true, "¡Correcto! 🎉");
            } else {
                streak = 0;
                showFeedback(false, `Incorrecto. La respuesta correcta es: "${currentQuestion.correct}"`);
            }
            
            updateDisplay();
            document.getElementById('nextButtonContainer').classList.remove('hidden');
        }

        function showFeedback(correct, message) {
            const feedback = document.getElementById('feedback');
            feedback.textContent = message;
            feedback.className = 'feedback ' + (correct ? 'correct' : 'incorrect');
            feedback.classList.remove('hidden');
        }

        function nextRound() {
            currentRound++;
            loadRound();
        }

        function updateDisplay() {
            document.getElementById('roundDisplay').textContent = `${currentRound + 1}/${questions.length}`;
            document.getElementById('scoreDisplay').textContent = score;
            document.getElementById('streakDisplay').textContent = streak + '🔥';
            
            const progress = ((currentRound) / questions.length) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function showResults() {
            document.getElementById('gameScreen').classList.add('hidden');
            document.getElementById('resultsScreen').classList.remove('hidden');
            
            const maxScore = questions.length * 10;
            const percentage = (score / maxScore) * 100;
            
            let stars = '';
            let performance = '';
            
            if (percentage >= 80) {
                stars = '⭐⭐⭐';
                performance = '¡Excelente trabajo! Dominas los pronombres personales.';
            } else if (percentage >= 60) {
                stars = '⭐⭐';
                performance = '¡Muy bien! Continúa practicando.';
            } else {
                stars = '⭐';
                performance = '¡Buen intento! Sigue practicando para mejorar.';
            }
            
            document.getElementById('starsDisplay').textContent = stars;
            document.getElementById('finalScore').textContent = score + ' puntos';
            document.getElementById('performance').textContent = performance;
        }

        function restartGame() {
            document.getElementById('resultsScreen').classList.add('hidden');
            document.getElementById('welcomeScreen').classList.remove('hidden');
        }

        function goBack() {
            window.history.back();
        }