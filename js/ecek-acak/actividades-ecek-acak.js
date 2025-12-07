        // Actividad 1: Conjugación Básica
        function checkFutureConjugation() {
            const answers = {
                fut1: ['gideceğim', 'gidecegim'],
                fut2: ['yapacaksın', 'yapacaksin'],
                fut3: ['gelecek'],
                fut4: ['okuyacağız', 'okuyacagiz'],
                fut5: ['içeceksiniz', 'iceceksiniz']
            };
            
            let correct = 0;
            let total = 5;
            
            for (let key in answers) {
                const input = document.getElementById(key).value.toLowerCase().trim();
                if (answers[key].includes(input)) {
                    correct++;
                    document.getElementById(key).style.borderColor = '#28a745';
                } else {
                    document.getElementById(key).style.borderColor = '#dc3545';
                }
            }
            
            const resultDiv = document.getElementById('result1');
            resultDiv.style.display = 'block';
            
            if (correct === total) {
                resultDiv.className = 'result correct';
                resultDiv.innerHTML = `🎉 ¡Perfecto! ${correct}/${total} correctas. ¡Dominas la conjugación del futuro!`;
            } else if (correct >= 3) {
                resultDiv.className = 'result info';
                resultDiv.innerHTML = `👍 ¡Bien! ${correct}/${total} correctas. Sigue practicando.`;
            } else {
                resultDiv.className = 'result incorrect';
                resultDiv.innerHTML = `📚 ${correct}/${total} correctas. Revisa las reglas de armonía vocálica.`;
            }
        }
        
        function resetActivity1() {
            const inputs = ['fut1', 'fut2', 'fut3', 'fut4', 'fut5'];
            inputs.forEach(id => {
                document.getElementById(id).value = '';
                document.getElementById(id).style.borderColor = '#cbd5e0';
            });
            document.getElementById('result1').style.display = 'none';
        }

        // Actividad 2: Completa las Oraciones
        function checkSentences() {
            const answers = {
                sent1: ['gideceğim', 'gidecegim'],
                sent2: ['okuyacak'],
                sent3: ['içecek', 'icecek'],
                sent4: ['yapacağız', 'yapacagiz'],
                sent5: ['yiyecekler']
            };
            
            let correct = 0;
            let total = 5;
            
            for (let key in answers) {
                const input = document.getElementById(key).value.toLowerCase().trim();
                if (answers[key].includes(input)) {
                    correct++;
                    document.getElementById(key).style.borderColor = '#28a745';
                } else {
                    document.getElementById(key).style.borderColor = '#dc3545';
                }
            }
            
            const resultDiv = document.getElementById('result2');
            resultDiv.style.display = 'block';
            
            if (correct === total) {
                resultDiv.className = 'result correct';
                resultDiv.innerHTML = `🌟 ¡Excelente! ${correct}/${total} correctas. ¡Puedes usar el futuro en contexto!`;
            } else if (correct >= 3) {
                resultDiv.className = 'result info';
                resultDiv.innerHTML = `💪 ¡Buen trabajo! ${correct}/${total} correctas. Casi lo tienes.`;
            } else {
                resultDiv.className = 'result incorrect';
                resultDiv.innerHTML = `🔄 ${correct}/${total} correctas. Practica más las conjugaciones.`;
            }
        }
        
        function resetActivity2() {
            const inputs = ['sent1', 'sent2', 'sent3', 'sent4', 'sent5'];
            inputs.forEach(id => {
                document.getElementById(id).value = '';
                document.getElementById(id).style.borderColor = '#cbd5e0';
            });
            document.getElementById('result2').style.display = 'none';
        }

        // Actividad 3: Negativo e Interrogativo
        function checkNegativeInterrogative() {
            const answers = {
                neg1: ['gitmeyeceğim', 'gitmeyecegim'],
                int1: ['gelecek misin', 'gelecekmisin'],
                neg2: ['yapmayacak'],
                int2: ['okuyacak mıyız', 'okuyacak miyiz', 'okuyacakmıyız', 'okuyacakmiyiz']
            };
            
            let correct = 0;
            let total = 4;
            
            for (let key in answers) {
                const input = document.getElementById(key).value.toLowerCase().trim();
                if (answers[key].includes(input)) {
                    correct++;
                    document.getElementById(key).style.borderColor = '#28a745';
                } else {
                    document.getElementById(key).style.borderColor = '#dc3545';
                }
            }
            
            const resultDiv = document.getElementById('result3');
            resultDiv.style.display = 'block';
            
            if (correct === total) {
                resultDiv.className = 'result correct';
                resultDiv.innerHTML = `🏆 ¡Increíble! ${correct}/${total} correctas. ¡Maestro del futuro turco!`;
            } else if (correct >= 2) {
                resultDiv.className = 'result info';
                resultDiv.innerHTML = `✨ ${correct}/${total} correctas. Revisa las formas negativa e interrogativa.`;
            } else {
                resultDiv.className = 'result incorrect';
                resultDiv.innerHTML = `📖 ${correct}/${total} correctas. Estudia más las transformaciones.`;
            }
        }
        
        function resetActivity3() {
            const inputs = ['neg1', 'int1', 'neg2', 'int2'];
            inputs.forEach(id => {
                document.getElementById(id).value = '';
                document.getElementById(id).style.borderColor = '#cbd5e0';
            });
            document.getElementById('result3').style.display = 'none';
        }

        // Actividad 4: Sufijos
        function checkSuffixes() {
            const answers = {
                suf1: 'ecek',
                suf2: 'acak',
                suf3: 'ecek',
                suf4: 'acak',
                suf5: 'ecek'
            };
            
            let correct = 0;
            let total = 5;
            
            for (let key in answers) {
                const select = document.getElementById(key);
                if (select.value === answers[key]) {
                    correct++;
                    select.style.borderColor = '#28a745';
                } else {
                    select.style.borderColor = '#dc3545';
                }
            }
            
            const resultDiv = document.getElementById('result4');
            resultDiv.style.display = 'block';
            
            if (correct === total) {
                resultDiv.className = 'result correct';
                resultDiv.innerHTML = `🎯 ¡Perfecto! ${correct}/${total} correctas. ¡Dominas la armonía vocálica!`;
            } else if (correct >= 3) {
                resultDiv.className = 'result info';
                resultDiv.innerHTML = `👏 ${correct}/${total} correctas. Casi perfecto.`;
            } else {
                resultDiv.className = 'result incorrect';
                resultDiv.innerHTML = `📝 ${correct}/${total} correctas. Repasa la regla de armonía vocálica.`;
            }
        }
        
        function resetActivity4() {
            const selects = ['suf1', 'suf2', 'suf3', 'suf4', 'suf5'];
            selects.forEach(id => {
                document.getElementById(id).value = '';
                document.getElementById(id).style.borderColor = '#cbd5e0';
            });
            document.getElementById('result4').style.display = 'none';
        }