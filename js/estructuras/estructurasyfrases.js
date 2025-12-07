    function checkWordOrder() {
        const order1 = document.getElementById('order1').value.toLowerCase().trim();
        const order2 = document.getElementById('order2').value.toLowerCase().trim();
        const result = document.getElementById('order-result');
        
        let score = 0;
        let feedback = '';
        
        if (order1 === 'ben çay içiyorum') {
            score++;
            feedback += '✅ Primera frase correcta: "Ben çay içiyorum"<br>';
        } else {
            feedback += '❌ Primera frase incorrecta. La respuesta correcta es: "Ben çay içiyorum"<br>';
        }
        
        if (order2 === 'o kitap okuyor') {
            score++;
            feedback += '✅ Segunda frase correcta: "O kitap okuyor"<br>';
        } else {
            feedback += '❌ Segunda frase incorrecta. La respuesta correcta es: "O kitap okuyor"<br>';
        }
        
        result.innerHTML = `<div class="result ${score === 2 ? 'correct' : 'incorrect'}">
            ${feedback}
            <strong>Puntuación: ${score}/2</strong>
        </div>`;
    }
    
    // Función para verificar huecos
    function checkGaps() {
        const gap1 = document.getElementById('gap1').value.toLowerCase().trim();
        const gap2 = document.getElementById('gap2').value.toLowerCase().trim();
        const result = document.getElementById('gaps-result');
        
        let score = 0;
        let feedback = '';
        
        if (gap1 === 'ne') {
            score++;
            feedback += '✅ Primer hueco correcto: "ne"<br>';
        } else {
            feedback += '❌ Primer hueco incorrecto. La respuesta correcta es: "ne"<br>';
        }
        
        if (gap2 === 'kitap') {
            score++;
            feedback += '✅ Segundo hueco correcto: "kitap"<br>';
        } else {
            feedback += '❌ Segundo hueco incorrecto. La respuesta correcta es: "kitap"<br>';
        }
        
        result.innerHTML = `<div class="result ${score === 2 ? 'correct' : 'incorrect'}">
            ${feedback}
            <strong>Puntuación: ${score}/2</strong>
        </div>`;
    }
    
    // Variables para el mini-juego
    let selectedWords = [];
    let targetSentence = ['ben', 'bir', 'kitap', 'okuyorum'];
    
    // Función para agregar palabra a la frase
    function addWord(wordTile) {
        if (wordTile.classList.contains('used')) return;
        
        const word = wordTile.textContent.toLowerCase();
        const sentenceArea = document.getElementById('sentence-area');
        
        // Remover el prompt si está presente
        const prompt = sentenceArea.querySelector('.sentence-prompt');
        if (prompt) prompt.remove();
        
        // Agregar palabra a la frase
        selectedWords.push(word);
        wordTile.classList.add('used');
        
        // Crear elemento de palabra en la frase
        const wordElement = document.createElement('span');
        wordElement.className = 'sentence-word';
        wordElement.textContent = wordTile.textContent;
        wordElement.onclick = function() { removeWord(this, wordTile); };
        sentenceArea.appendChild(wordElement);
    }
    
    // Función para remover palabra de la frase
    function removeWord(wordElement, originalTile) {
        const word = wordElement.textContent.toLowerCase();
        const index = selectedWords.indexOf(word);
        
        if (index > -1) {
            selectedWords.splice(index, 1);
            originalTile.classList.remove('used');
            wordElement.remove();
            
            // Si no hay palabras, mostrar prompt
            const sentenceArea = document.getElementById('sentence-area');
            if (selectedWords.length === 0) {
                sentenceArea.innerHTML = '<span class="sentence-prompt">Construye: "Yo leo un libro"</span>';
            }
        }
    }
    
    // Función para verificar la frase construida
    function checkSentence() {
        const result = document.getElementById('sentence-result');
        
        if (selectedWords.length === 0) {
            result.innerHTML = '<div class="result incorrect">Por favor, construye una frase primero.</div>';
            return;
        }
        
        const isCorrect = JSON.stringify(selectedWords) === JSON.stringify(targetSentence);
        
        result.innerHTML = `<div class="result ${isCorrect ? 'correct' : 'incorrect'}">
            ${isCorrect ? 
                '🎉 ¡Excelente! Has construido correctamente: "Ben bir kitap okuyorum" (Yo leo un libro)' : 
                `❌ Incorrecto. Tu frase: "${selectedWords.join(' ')}"<br>La frase correcta es: "Ben bir kitap okuyorum"`
            }
        </div>`;
    }
    
    // Función para limpiar la frase
    function clearSentence() {
        selectedWords = [];
        const sentenceArea = document.getElementById('sentence-area');
        const wordTiles = document.querySelectorAll('.word-tile');
        
        // Restaurar todas las palabras
        wordTiles.forEach(tile => tile.classList.remove('used'));
        
        // Limpiar área de la frase
        sentenceArea.innerHTML = '<span class="sentence-prompt">Construye: "Yo leo un libro"</span>';
        
        // Limpiar resultado
        document.getElementById('sentence-result').innerHTML = '';
    }
    
    // Mejorar interacción de dropdown en móviles
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdown = this.parentElement;
            
            // Cerrar otros dropdowns
            document.querySelectorAll('.dropdown.active').forEach(d => {
                if (d !== dropdown) d.classList.remove('active');
            });
            
            // Toggle dropdown actual
            dropdown.classList.toggle('active');
        });
    });
    
    // Cerrar dropdowns al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.active').forEach(d => {
                d.classList.remove('active');
            });
        }
    });