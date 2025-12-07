        function checkGreetings() {
            // Define correct answers (including common variations)
            const answers = {
                morning: ['gunaydın', 'günaydın'],
                thanks: ['teşekkürler', 'teşekkür ederim'],
                hello: ['merhaba', 'selam'],
                night: ['iyi geceler'],
                despedirse: ['hoş çakal', 'görüşürüz', 'görüşmek üzere'],
                disculparse: ['özür dilerim', 'kusura bakma', 'pardon', 'effeder misin'],
                please: ['lütfen'],
                'como-estas': ['nasılsın', 'nasilsin']
            };

            let correct = 0;
            let total = Object.keys(answers).length;
            let feedback = [];

            // Check each answer
            for (let id in answers) {
                const input = document.getElementById(id);
                const userAnswer = input.value.toLowerCase().trim();
                const correctAnswers = answers[id];
                
                if (correctAnswers.some(answer => answer === userAnswer)) {
                    input.classList.remove('incorrect');
                    input.classList.add('correct');
                    correct++;
                } else {
                    input.classList.remove('correct');
                    input.classList.add('incorrect');
                    
                    // Provide hints for common mistakes
                    let hint = '';
                    switch(id) {
                        case 'morning':
                            hint = 'Pista: Se dice al comenzar el día';
                            break;
                        case 'thanks':
                            hint = 'Pista: Expresión de agradecimiento';
                            break;
                        case 'hello':
                            hint = 'Pista: Saludo informal muy común';
                            break;
                        case 'night':
                            hint = 'Pista: Se dice al final del día';
                            break;
                        case 'despedirse':
                            hint = 'Pista: Múltiples opciones válidas (adiós, hasta luego...)';
                            break;
                        case 'disculparse':
                            hint = 'Pista: Múltiples opciones válidas (lo siento, perdón...)';
                            break;
                        case 'please':
                            hint = 'Pista: Se usa para pedir algo cortésmente';
                            break;
                        case 'como-estas':
                            hint = 'Pista: Pregunta sobre el estado de una persona';
                            break;
                    }
                    feedback.push(hint);
                }
            }

            // Display results
            const resultDiv = document.getElementById('greet-result');
            let resultClass = '';
            let resultMessage = '';

            if (correct === total) {
                resultClass = 'success';
                resultMessage = `¡Excelente! 🎉 Has completado todas las ${total} respuestas correctamente.`;
            } else if (correct > total / 2) {
                resultClass = 'partial';
                resultMessage = `¡Bien! ${correct} de ${total} respuestas correctas. ¡Sigue intentando! 💪`;
            } else {
                resultClass = 'error';
                resultMessage = `${correct} de ${total} respuestas correctas. ¡No te rindas! 📚`;
            }

            resultDiv.className = resultClass;
            resultDiv.innerHTML = resultMessage;

            // Add hints for incorrect answers
            if (feedback.length > 0) {
                const hintDiv = document.createElement('div');
                hintDiv.className = 'hint';
                hintDiv.innerHTML = '<strong>Pistas:</strong><br>' + feedback.join('<br>');
                resultDiv.appendChild(hintDiv);
            }

            // Scroll to results
            resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // Add enter key functionality
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                checkGreetings();
            }
        });

        // Clear styling when user starts typing
        document.querySelectorAll('input[type="text"]').forEach(input => {
            input.addEventListener('input', function() {
                this.classList.remove('correct', 'incorrect');
            });
        });