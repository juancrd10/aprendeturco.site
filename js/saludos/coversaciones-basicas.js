        const dialogues = [
            {
                context: "Por la mañana en la oficina",
                lines: [
                    { speaker: "Ali", text: "_____, Ayşe! Nasılsın?" },
                    { speaker: "Ayşe", text: "İyiyim, teşekkür ederim. Sen _____?" }
                ],
                blanks: [
                    { correct: "Günaydın", options: ["Günaydın", "İyi geceler", "Hoşça kal", "Tünaydın"] },
                    { correct: "nasılsın", options: ["nasılsın", "nerelisin", "kaç yaşındasın", "adın ne"] }
                ]
            },
            {
                context: "Conociendo a alguien nuevo",
                lines: [
                    { speaker: "Mehmet", text: "Merhaba! Benim adım Mehmet. _____?" },
                    { speaker: "Laura", text: "Benim adım Laura. _____." }
                ],
                blanks: [
                    { correct: "Senin adın ne", options: ["Senin adın ne", "Kaç yaşındasın", "Nereye gidiyorsun", "Ne yapıyorsun"] },
                    { correct: "Tanıştığımıza memnun oldum", options: ["Tanıştığımıza memnun oldum", "Görüşürüz", "Güle güle", "İyi akşamlar"] }
                ]
            },
            {
                context: "Despedida al final del día",
                lines: [
                    { speaker: "Zeynep", text: "Tamam, ben gidiyorum. _____!" },
                    { speaker: "Can", text: "_____! Yarın görüşürüz." }
                ],
                blanks: [
                    { correct: "İyi akşamlar", options: ["İyi akşamlar", "Günaydın", "Afiyet olsun", "Hoş geldin"] },
                    { correct: "İyi akşamlar", options: ["İyi akşamlar", "Merhaba", "Nasılsın", "Teşekkürler"] }
                ]
            },
            {
                context: "Agradeciendo ayuda",
                lines: [
                    { speaker: "Tourist", text: "Yardımınız için çok _____." },
                    { speaker: "Local", text: "_____. Rica ederim!" }
                ],
                blanks: [
                    { correct: "teşekkür ederim", options: ["teşekkür ederim", "memnun oldum", "özür dilerim", "güle güle"] },
                    { correct: "Bir şey değil", options: ["Bir şey değil", "Hoşça kal", "İyi geceler", "Nasılsın"] }
                ]
            },
            {
                context: "En un restaurante",
                lines: [
                    { speaker: "Camarero", text: "_____! Buyurun." },
                    { speaker: "Cliente", text: "Teşekkürler. Menüyü _____ miyim?" }
                ],
                blanks: [
                    { correct: "Hoş geldiniz", options: ["Hoş geldiniz", "Güle güle", "İyi geceler", "Görüşürüz"] },
                    { correct: "alabilir", options: ["alabilir", "verebilir", "söyleyebilir", "gidebilir"] }
                ]
            },
            {
                context: "Disculpándose",
                lines: [
                    { speaker: "Person A", text: "Ah, _____! Seni görmedim." },
                    { speaker: "Person B", text: "_____, sorun değil!" }
                ],
                blanks: [
                    { correct: "Özür dilerim", options: ["Özür dilerim", "Teşekkürler", "Merhaba", "Güle güle"] },
                    { correct: "Önemli değil", options: ["Önemli değil", "Hoşça kal", "Nasılsın", "İyi geceler"] }
                ]
            },
            {
                context: "Por la noche antes de dormir",
                lines: [
                    { speaker: "Anne", text: "Çocuklar, artık uyuma zamanı. _____!" },
                    { speaker: "Çocuklar", text: "_____, anne! Seni seviyoruz." }
                ],
                blanks: [
                    { correct: "İyi geceler", options: ["İyi geceler", "Günaydın", "İyi günler", "Hoşça kal"] },
                    { correct: "İyi geceler", options: ["İyi geceler", "Merhaba", "Teşekkürler", "Güle güle"] }
                ]
            },
            {
                context: "Preguntando cómo está alguien",
                lines: [
                    { speaker: "Fatma", text: "Selam Ahmet! _____?" },
                    { speaker: "Ahmet", text: "_____, sen nasılsın?" }
                ],
                blanks: [
                    { correct: "Nasılsın", options: ["Nasılsın", "Nerelisin", "Kaç yaşındasın", "Ne zaman"] },
                    { correct: "İyiyim teşekkürler", options: ["İyiyim teşekkürler", "Güle güle", "Hoşça kal", "Özür dilerim"] }
                ]
            }
        ];

        let score = 0;
        let streak = 0;
        let currentRound = 0;
        let currentDialogue = null;
        let currentBlankIndex = 0;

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
            if (currentRound >= dialogues.length) {
                showResults();
                return;
            }

            currentDialogue = dialogues[currentRound];
            currentBlankIndex = 0;
            
            updateDisplay();
            renderDialogue();
            renderOptions();
            
            document.getElementById('feedback').classList.add('hidden');
            document.getElementById('nextButtonContainer').classList.add('hidden');
        }

        function renderDialogue() {
            const box = document.getElementById('dialogueBox');
            let html = `<h3 style="color: #764ba2; margin-bottom: 1rem;">📍 ${currentDialogue.context}</h3>`;
            
            currentDialogue.lines.forEach((line, i) => {
                html += `<div class="dialogue-line">
                    <span class="speaker">${line.speaker}:</span>
                    ${line.text.replace('_____', `<span class="blank" id="blank${i}">_____</span>`)}
                </div>`;
            });
            
            box.innerHTML = html;
        }

        function renderOptions() {
            const grid = document.getElementById('optionsGrid');
            const currentBlank = currentDialogue.blanks[currentBlankIndex];
            const shuffled = [...currentBlank.options].sort(() => Math.random() - 0.5);
            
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
            const currentBlank = currentDialogue.blanks[currentBlankIndex];
            const blankEl = document.getElementById(`blank${currentBlankIndex}`);
            const isCorrect = selected === currentBlank.correct;
            
            // Deshabilitar todos los botones
            document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
            
            // Actualizar el blank
            blankEl.textContent = selected;
            blankEl.classList.add('filled');
            blankEl.classList.add(isCorrect ? 'correct' : 'incorrect');
            
            if (isCorrect) {
                score += 10 + (streak * 2);
                streak++;
                showFeedback(true, "¡Correcto! 🎉");
            } else {
                streak = 0;
                showFeedback(false, `Incorrecto. La respuesta correcta es: "${currentBlank.correct}"`);
            }
            
            updateDisplay();
            
            // Siguiente blank o siguiente ronda
            currentBlankIndex++;
            if (currentBlankIndex < currentDialogue.blanks.length) {
                setTimeout(() => {
                    document.getElementById('feedback').classList.add('hidden');
                    renderOptions();
                }, 2000);
            } else {
                document.getElementById('nextButtonContainer').classList.remove('hidden');
            }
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
            document.getElementById('roundDisplay').textContent = `${currentRound + 1}/${dialogues.length}`;
            document.getElementById('scoreDisplay').textContent = score;
            document.getElementById('streakDisplay').textContent = streak + '🔥';
            
            const progress = ((currentRound) / dialogues.length) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function showResults() {
            document.getElementById('gameScreen').classList.add('hidden');
            document.getElementById('resultsScreen').classList.remove('hidden');
            
            const maxScore = dialogues.length * 2 * 10; // Aproximado
            const percentage = (score / maxScore) * 100;
            
            let stars = '';
            let performance = '';
            
            if (percentage >= 80) {
                stars = '⭐⭐⭐';
                performance = '¡Excelente trabajo! Dominas las conversaciones básicas.';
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