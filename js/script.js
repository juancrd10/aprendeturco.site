// Variables globales
let currentMatchingPairs = [];
let selectedMatchItems = [];
let gameInProgress = false;

// Variables globales
let isLoginMode = true;

// Elementos del DOM
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const authModal = document.getElementById('authModal');
const closeBtn = document.querySelector('.close');
const modalTitle = document.getElementById('modalTitle');
const authForm = document.getElementById('authForm');
const submitBtn = document.getElementById('submitBtn');
const switchText = document.getElementById('switchText');
const switchLink = document.getElementById('switchLink');

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Abrir modal de login
    loginBtn.addEventListener('click', () => {
        openModal(true);
    });

    // Abrir modal de registro
    registerBtn.addEventListener('click', () => {
        openModal(false);
    });

    // Cerrar modal con X
    closeBtn.addEventListener('click', closeModal);

    // Cerrar modal al hacer click fuera
    window.addEventListener('click', (e) => {
        if (e.target === authModal) {
            closeModal();
        }
    });

    // Cambiar entre login y registro
    switchLink.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode();
    });

    // Manejar envío del formulario
    authForm.addEventListener('submit', handleFormSubmit);

    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && authModal.style.display === 'block') {
            closeModal();
        }
    });
});

// Funciones principales
function openModal(loginMode = true) {
    isLoginMode = loginMode;
    updateModalContent();
    authModal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevenir scroll del body
    
    // Focus en el primer input
    setTimeout(() => {
        document.getElementById('email').focus();
    }, 100);
}

function closeModal() {
    authModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaurar scroll del body
    authForm.reset();
}

function updateModalContent() {
    if (isLoginMode) {
        modalTitle.textContent = 'Iniciar Sesión';
        submitBtn.textContent = 'Iniciar Sesión';
        switchText.innerHTML = '¿No tienes cuenta? <a href="#" id="switchLink">Crear cuenta</a>';
    } else {
        modalTitle.textContent = 'Crear Cuenta';
        submitBtn.textContent = 'Crear Cuenta';
        switchText.innerHTML = '¿Ya tienes cuenta? <a href="#" id="switchLink">Iniciar sesión</a>';
    }
    
    // Re-asignar event listener al nuevo link
    document.getElementById('switchLink').addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode();
    });
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    updateModalContent();
    authForm.reset();
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validación básica
    if (!isValidEmail(email)) {
        showMessage('Por favor, ingresa un correo electrónico válido.', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('La contraseña debe tener al menos 6 caracteres.', 'error');
        return;
    }
    
    // Simular proceso de autenticación
    submitBtn.textContent = 'Procesando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        if (isLoginMode) {
            handleLogin(email, password);
        } else {
            handleRegister(email, password);
        }
        
        submitBtn.disabled = false;
        submitBtn.textContent = isLoginMode ? 'Iniciar Sesión' : 'Crear Cuenta';
    }, 1500);
}

function handleLogin(email, password) {
    // Aquí implementarías la lógica real de login con tu backend
    // Por ahora, simulamos una respuesta
    
    const savedUser = localStorage.getItem('user_' + email);
    
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        if (userData.password === password) {
            showMessage('¡Inicio de sesión exitoso!', 'success');
            setTimeout(() => {
                closeModal();
                updateUIForLoggedUser(email);
            }, 1000);
        } else {
            showMessage('Contraseña incorrecta.', 'error');
        }
    } else {
        showMessage('Usuario no encontrado. ¿Deseas crear una cuenta?', 'error');
    }
}

function handleRegister(email, password) {
    // Verificar si el usuario ya existe
    const existingUser = localStorage.getItem('user_' + email);
    
    if (existingUser) {
        showMessage('Este correo ya está registrado. ¿Deseas iniciar sesión?', 'error');
        return;
    }
    
    // Guardar nuevo usuario
    const userData = {
        email: email,
        password: password,
        registeredAt: new Date().toISOString()
    };
    
    localStorage.setItem('user_' + email, JSON.stringify(userData));
    showMessage('¡Cuenta creada exitosamente!', 'success');
    
    setTimeout(() => {
        closeModal();
        updateUIForLoggedUser(email);
    }, 1000);
}

function updateUIForLoggedUser(email) {
    // Ocultar botones de auth y mostrar info del usuario
    document.querySelector('.auth-buttons').innerHTML = `
        <div class="user-info">
            <span class="user-email">${email}</span>
            <button class="auth-btn logout-btn" onclick="handleLogout()">Cerrar Sesión</button>
        </div>
    `;
    
    // Guardar sesión actual
    localStorage.setItem('currentUser', email);
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    
    // Restaurar botones originales
    document.querySelector('.auth-buttons').innerHTML = `
        <button class="auth-btn login-btn" id="loginBtn">Iniciar Sesión</button>
        <button class="auth-btn register-btn" id="registerBtn">Crear Cuenta</button>
    `;
    
    // Re-asignar event listeners
    document.getElementById('loginBtn').addEventListener('click', () => openModal(true));
    document.getElementById('registerBtn').addEventListener('click', () => openModal(false));
    
    showMessage('Sesión cerrada correctamente.', 'success');
}

function showMessage(message, type) {
    // Crear elemento de mensaje
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Estilos del mensaje
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        ${type === 'success' ? 'background: #27ae60;' : 'background: #e74c3c;'}
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remover mensaje después de 4 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 4000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Verificar si hay una sesión activa al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        updateUIForLoggedUser(currentUser);
    }
});

// Agregar estilos de animación al head
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .user-info {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .user-email {
        color: #2c3e50;
        font-weight: 500;
        font-size: 0.9rem;
    }
    
    .logout-btn {
        background: #e74c3c !important;
        color: white !important;
        border: 2px solid #e74c3c !important;
    }
    
    .logout-btn:hover {
        background: #c0392b !important;
        border-color: #c0392b !important;
    }
`;
document.head.appendChild(style);


// Función para mostrar/ocultar sección de respuestas
document.addEventListener('DOMContentLoaded', function() {
    const respuestasLink = document.getElementById('respuestas-link');
    const respuestasSection = document.getElementById('respuestas');
    
    respuestasLink.addEventListener('click', function(e) {
        e.preventDefault();
        if (respuestasSection.style.display === 'none' || respuestasSection.style.display === '') {
            respuestasSection.style.display = 'block';
            respuestasSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            respuestasSection.style.display = 'none';
        }
    });
    
    // Inicializar juegos
    initializeDragAndDrop();
    generateWordSearch();
    initMatchingGame();
    generateVocabWordSearch();
});

// ========== SECCIÓN ALFABETO ==========


function resetSuffixGame() {
    // Resetear sufijos
    document.querySelectorAll('.suffix-tile').forEach(tile => {
        tile.style.opacity = '1';
        tile.draggable = true;
        tile.classList.remove('used');
    });
    
    // Resetear palabras raíz
    document.querySelectorAll('.root-word').forEach(word => {
        word.classList.remove('correct');
        word.innerHTML = word.textContent.split(' + ')[0]; // Mantener solo la raíz
    });
    
    document.getElementById('suffix-result').innerHTML = '';
    initializeSuffixDragAndDrop();
}

function initializeSuffixDragAndDrop() {
    const suffixTiles = document.querySelectorAll('.suffix-tile');
    const rootWords = document.querySelectorAll('.root-word');
    
    suffixTiles.forEach(tile => {
        tile.addEventListener('dragstart', handleSuffixDragStart);
        tile.addEventListener('dragend', handleSuffixDragEnd);
    });
    
    rootWords.forEach(word => {
        word.addEventListener('dragover', handleSuffixDragOver);
        word.addEventListener('drop', handleSuffixDrop);
        word.addEventListener('dragenter', handleSuffixDragEnter);
        word.addEventListener('dragleave', handleSuffixDragLeave);
    });
}

function handleSuffixDragStart(e) {
    this.classList.add('dragging');
    e.dataTransfer.setData('text/plain', this.dataset.suffix);
}

function handleSuffixDragEnd(e) {
    this.classList.remove('dragging');
}

function handleSuffixDragOver(e) {
    e.preventDefault();
}

function handleSuffixDragEnter(e) {
    e.preventDefault();
    this.classList.add('drag-over');
}

function handleSuffixDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleSuffixDrop(e) {
    e.preventDefault();
    this.classList.remove('drag-over');
    
    const draggedSuffix = e.dataTransfer.getData('text/plain');
    const neededSuffix = this.dataset.needs;
    
    if (draggedSuffix === neededSuffix) {
        this.classList.add('correct');
        this.innerHTML += ` + ${draggedSuffix}`;
        
        // Ocultar el sufijo usado
        const draggedElement = document.querySelector(`[data-suffix="${draggedSuffix}"]`);
        draggedElement.style.opacity = '0.3';
        draggedElement.draggable = false;
        
        checkSuffixGameCompletion();
    } else {
        this.style.background = '#ffebee';
        setTimeout(() => {
            this.style.background = '#ecf0f1';
        }, 1000);
    }
}

function checkSuffixGameCompletion() {
    const correctWords = document.querySelectorAll('.root-word.correct');
    if (correctWords.length === 3) {
        document.getElementById('suffix-result').innerHTML = 
            '<div class="result correct">¡Excelente! Has aplicado todos los sufijos correctamente.</div>';
    }
}

// ========== SECCIÓN VOCABULARIO ==========
function checkMatching() {
    const wordElements = document.querySelectorAll('.match-word');
    const translationElements = document.querySelectorAll('.match-translation');
    
    let correctMatches = 0;
    const pairs = {
        'hastane': 'hospital',
        'para': 'dinero',
        'yakın': 'cerca'
    };
    
    wordElements.forEach(wordEl => {
        const word = wordEl.dataset.word;
        const selectedTranslation = document.querySelector('.match-translation.selected');
        
        if (selectedTranslation && pairs[word] === selectedTranslation.dataset.translation) {
            wordEl.classList.add('matched');
            selectedTranslation.classList.add('matched');
            correctMatches++;
        }
    });
    
    const result = document.getElementById('matching-result');
    if (correctMatches === 3) {
        result.innerHTML = '<div class="result correct">¡Perfecto! Has emparejado todo el vocabulario correctamente.</div>';
    } else {
        result.innerHTML = '<div class="result info">Haz clic en una palabra turca y luego en su traducción al español.</div>';
    }
}

// Agregar funcionalidad de matching para vocabulario
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const matchWords = document.querySelectorAll('.match-word');
        const matchTranslations = document.querySelectorAll('.match-translation');
        
        matchWords.forEach(word => {
            word.addEventListener('click', () => selectVocabItem(word, 'word'));
        });
        
        matchTranslations.forEach(translation => {
            translation.addEventListener('click', () => selectVocabItem(translation, 'translation'));
        });
    }, 100);
});

function selectVocabItem(item, type) {
    if (item.classList.contains('matched')) return;
    
    item.classList.toggle('selected');
    
    // Verificar matches automáticamente
    const selectedWord = document.querySelector('.match-word.selected');
    const selectedTranslation = document.querySelector('.match-translation.selected');
    
    if (selectedWord && selectedTranslation) {
        checkVocabMatch(selectedWord, selectedTranslation);
    }
}

function checkVocabMatch(wordEl, translationEl) {
    const pairs = {
        'hastane': 'hospital',
        'para': 'dinero',
        'yakın': 'cerca'
    };
    
    setTimeout(() => {
        if (pairs[wordEl.dataset.word] === translationEl.dataset.translation) {
            wordEl.classList.remove('selected');
            translationEl.classList.remove('selected');
            wordEl.classList.add('matched');
            translationEl.classList.add('matched');
            
            // Verificar si todo está completo
            const allMatched = document.querySelectorAll('.match-word.matched, .match-translation.matched').length;
            if (allMatched === 6) {
                document.getElementById('matching-result').innerHTML = 
                    '<div class="result correct">¡Excelente! Has emparejado todo el vocabulario correctamente.</div>';
            }
        } else {
            wordEl.classList.remove('selected');
            translationEl.classList.remove('selected');
        }
    }, 500);
}

function checkDialogues() {
    const directionAnswer = document.getElementById('direction').value.toLowerCase().trim();
    const priceAnswer = document.getElementById('price').value;
    
    let correct = 0;
    
    if (directionAnswer === 'düz') correct++;
    if (priceAnswer === 'pahalı') correct++;
    
    const result = document.getElementById('dialogues-result');
    if (correct === 2) {
        result.innerHTML = '<div class="result correct">¡Excelente! Entiendes los diálogos cotidianos.</div>';
    } else {
        result.innerHTML = `<div class="result incorrect">Tienes ${correct} de 2 correctas. Practica más los diálogos.</div>`;
    }
}

function generateVocabWordSearch() {
    const grid = document.getElementById('vocab-search-grid');
    if (!grid) return;
    
    const words = ['HASTANE', 'PARA', 'YAKIN', 'OTOBÜS'];
    const gridSize = 10;
    const letters = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
    
    // Crear grid vacío
    let gameGrid = [];
    for (let i = 0; i < gridSize; i++) {
        gameGrid[i] = [];
        for (let j = 0; j < gridSize; j++) {
            gameGrid[i][j] = letters[Math.floor(Math.random() * letters.length)];
        }
    }
    
    // Colocar palabras
    words.forEach(word => {
        let placed = false;
        let attempts = 0;
        while (!placed && attempts < 50) {
            const direction = Math.floor(Math.random() * 2);
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * gridSize);
            
            if (direction === 0 && col + word.length <= gridSize) {
                for (let i = 0; i < word.length; i++) {
                    gameGrid[row][col + i] = word[i];
                }
                placed = true;
            } else if (direction === 1 && row + word.length <= gridSize) {
                for (let i = 0; i < word.length; i++) {
                    gameGrid[row + i][col] = word[i];
                }
                placed = true;
            }
            attempts++;
        }
    });
    
    // Renderizar grid
    grid.innerHTML = '';
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            cell.textContent = gameGrid[i][j];
            cell.addEventListener('click', function() {
                this.classList.toggle('found');
                checkVocabWordSearchCompletion();
            });
            grid.appendChild(cell);
        }
    }
}

function checkVocabWordSearchCompletion() {
    const foundCells = document.querySelectorAll('#vocab-search-grid .grid-cell.found');
    if (foundCells.length >= 15) {
        document.getElementById('vocab-search-result').innerHTML = 
            '<div class="result correct">¡Buen trabajo! Has encontrado muchas letras. ¿Puedes identificar las palabras completas?</div>';
    }
}

// ========== FUNCIONES AUXILIARES ==========

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// Smooth scrolling para navegación
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#' && this.id === 'respuestas-link') {
                return; // Ya manejado por el event listener específico
            }
            
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Inicializar juegos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Pequeño delay para asegurar que todos los elementos estén renderizados
    setTimeout(() => {
        if (document.getElementById('suffix-game')) {
            initializeSuffixDragAndDrop();
        }
        if (document.getElementById('verb-matching')) {
            initVerbMatching();
        }
    }, 500);
});

// Función para mostrar progreso del usuario
function updateProgress() {
    // Esta función podría expandirse para trackear el progreso del usuario
    console.log('Progreso actualizado');
}

// Event listeners adicionales para mejorar la experiencia
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.tagName === 'INPUT' && focusedElement.type === 'text') {
            // Encontrar el botón de verificar más cercano
            const parentActivity = focusedElement.closest('.activity');
            if (parentActivity) {
                const verifyButton = parentActivity.querySelector('button');
                if (verifyButton) {
                    verifyButton.click();
                }
            }
        }
    }
});

// Función para limpiar todos los resultados
function clearAllResults() {
    const results = document.querySelectorAll('[id$="-result"]');
    results.forEach(result => {
        result.innerHTML = '';
    });
}

// Función para mostrar consejos
function showTip(message) {
    const tip = document.createElement('div');
    tip.className = 'tip';
    tip.innerHTML = `<div class="result info">${message}</div>`;
    tip.style.position = 'fixed';
    tip.style.top = '20px';
    tip.style.right = '20px';
    tip.style.zIndex = '1001';
    tip.style.maxWidth = '300px';
    
    document.body.appendChild(tip);
    
    setTimeout(() => {
        tip.remove();
    }, 3000);
}

// Validación de entrada para mejorar la experiencia del usuario
function normalizeInput(input) {
    if (typeof input !== 'string') return '';
    return input.toLowerCase()
                .trim()
                .replace(/ı/g, 'i')
                .replace(/ğ/g, 'g')
                .replace(/ü/g, 'u')
                .replace(/ş/g, 's')
                .replace(/ç/g, 'c')
                .replace(/ö/g, 'o');
}

// Función para proporcionar feedback más detallado
function provideDetailedFeedback(userAnswer, correctAnswer, elementId) {
    if (!userAnswer || !correctAnswer || !elementId) return;
    
    const similarity = calculateSimilarity(userAnswer, correctAnswer);
    const resultElement = document.getElementById(elementId);
    
    if (!resultElement) return;
    
    if (similarity > 0.8) {
        resultElement.innerHTML = '<div class="result info">¡Muy cerca! Revisa la ortografía.</div>';
    } else if (similarity > 0.5) {
        resultElement.innerHTML = '<div class="result info">Vas por buen camino. Verifica la respuesta completa.</div>';
    } else {
        resultElement.innerHTML = '<div class="result incorrect">Intenta de nuevo. Puedes revisar las respuestas al final.</div>';
    }
}

function calculateSimilarity(str1, str2) {
    if (!str1 || !str2) return 0;
    
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const distance = levenshteinDistance(longer, shorter);
    return (longer.length - distance) / longer.length;
}

function levenshteinDistance(str1, str2) {
    if (!str1 || !str2) return Math.max(str1?.length || 0, str2?.length || 0);
    
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
        matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
        matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
        for (let j = 1; j <= str1.length; j++) {
            if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    
    return matrix[str2.length][str1.length];
}toLowerCase();
        
        if (userAnswer === correctAnswer) {
            correct++;
        }
    
    const result = document.getElementById('pron-result');
    if (correct === total) {
        result.innerHTML = '<div class="result correct">¡Excelente! Todas las pronunciaciones son correctas.</div>';
    } else {
        result.innerHTML = `<div class="result incorrect">Tienes ${correct} de ${total} correctas. Revisa las respuestas en la sección final.</div>`;
    }

function checkSpecialLetter() {
    const userAnswer = document.getElementById('special-letter').value;
    const result = document.getElementById('special-result');
    
    if (userAnswer === 'ö') {
        result.innerHTML = '<div class="result correct">¡Correcto! La letra especial en "görmek" es ö.</div>';
    } else {
        result.innerHTML = '<div class="result incorrect">Incorrecto. La letra especial en "görmek" es ö.</div>';
    }
}

function generateWordSearch() {
    const grid = document.getElementById('word-search-grid');
    if (!grid) return;
    
    const words = ['ÇAY', 'ŞEKİR', 'AĞAÇ'];
    const gridSize = 10;
    const letters = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
    
    // Crear grid vacío
    let gameGrid = [];
    for (let i = 0; i < gridSize; i++) {
        gameGrid[i] = [];
        for (let j = 0; j < gridSize; j++) {
            gameGrid[i][j] = letters[Math.floor(Math.random() * letters.length)];
        }
    }
    
    // Colocar palabras
    words.forEach(word => {
        let placed = false;
        let attempts = 0;
        while (!placed && attempts < 50) {
            const direction = Math.floor(Math.random() * 2); // 0: horizontal, 1: vertical
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * gridSize);
            
            if (direction === 0 && col + word.length <= gridSize) {
                // Colocar horizontalmente
                for (let i = 0; i < word.length; i++) {
                    gameGrid[row][col + i] = word[i];
                }
                placed = true;
            } else if (direction === 1 && row + word.length <= gridSize) {
                // Colocar verticalmente
                for (let i = 0; i < word.length; i++) {
                    gameGrid[row + i][col] = word[i];
                }
                placed = true;
            }
            attempts++;
        }
    });
    
    // Renderizar grid
    grid.innerHTML = '';
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            cell.textContent = gameGrid[i][j];
            cell.addEventListener('click', function() {
                this.classList.toggle('found');
            });
            grid.appendChild(cell);
        }
    }
}


// ========== SECCIÓN NÚMEROS ==========
function checkSeries() {
    const answers = {
        'series2': 'salı'
    };
    
    let correct = 0;
    let total = Object.keys(answers).length;
    
    for (let id in answers) {
        const userAnswer = document.getElementById(id).value.toLowerCase().trim();
        const correctAnswer = answers[id].toLowerCase();
        
        if (userAnswer === correctAnswer) {
            correct++;
        }
    }
    
    const result = document.getElementById('series-result');
    if (correct === total) {
        result.innerHTML = '<div class="result correct">¡Perfecto! Completaste las series correctamente.</div>';
    } else {
        result.innerHTML = `<div class="result incorrect">Tienes ${correct} de ${total} correctas. Revisa las series.</div>`;
    }
}


// ========== SECCIÓN FRASES ==========

function checkWordOrder() {
    const answers = {
        'order1': 'ben çay içiyorum',
        'order2': 'o kitap okuyor'
    };
    
    let correct = 0;
    let total = Object.keys(answers).length;
    
    for (let id in answers) {
        const userAnswer = document.getElementById(id).value.toLowerCase().trim();
        const correctAnswer = answers[id].toLowerCase();
        
        if (userAnswer === correctAnswer) {
            correct++;
        }
    }
    
    const result = document.getElementById('order-result');
    if (correct === total) {
        result.innerHTML = '<div class="result correct">¡Excelente! Entiendes el orden de las palabras en turco.</div>';
    } else {
        result.innerHTML = `<div class="result incorrect">Tienes ${correct} de ${total} correctas. Recuerda: Sujeto - Objeto - Verbo.</div>`;
    }
}

function checkGaps() {
    const answers = {
        'gap1': 'ne',
        'gap2': 'kitap'
    };
    
    let correct = 0;
    let total = Object.keys(answers).length;
    
    for (let id in answers) {
        const userAnswer = document.getElementById(id).value.toLowerCase().trim();
        const correctAnswer = answers[id].toLowerCase();
        
        if (userAnswer === correctAnswer) {
            correct++;
        }
    }
    
    const result = document.getElementById('gaps-result');
    if (correct === total) {
        result.innerHTML = '<div class="result correct">¡Perfecto! Has completado las frases correctamente.</div>';
    } else {
        result.innerHTML = `<div class="result incorrect">Tienes ${correct} de ${total} correctas. Revisa las palabras interrogativas.</div>`;
    }
}

// Sentence builder
let currentSentence = [];
const targetSentence = ['Ben', 'kitap', 'okuyorum'];

function addWord(wordElement) {
    if (wordElement.classList.contains('used')) return;
    
    const word = wordElement.textContent;
    currentSentence.push(word);
    wordElement.classList.add('used');
    
    updateSentenceArea();
}

function updateSentenceArea() {
    const sentenceArea = document.getElementById('sentence-area');
    const prompt = sentenceArea.querySelector('.sentence-prompt');
    
    // Limpiar área excepto el prompt
    sentenceArea.innerHTML = '';
    if (prompt) {
        sentenceArea.appendChild(prompt);
    }
    
    currentSentence.forEach(word => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'sentence-word';
        wordSpan.textContent = word;
        sentenceArea.appendChild(wordSpan);
    });
}

function checkSentence() {
    const result = document.getElementById('sentence-result');
    
    if (arraysEqual(currentSentence, targetSentence)) {
        result.innerHTML = '<div class="result correct">¡Excelente! Has construido la frase correctamente.</div>';
    } else {
        result.innerHTML = '<div class="result incorrect">No es correcto. La frase debe ser: "Ben kitap okuyorum".</div>';
    }
}

function clearSentence() {
    currentSentence = [];
    document.querySelectorAll('.word-tile').forEach(tile => {
        tile.classList.remove('used');
    });
    
    const sentenceArea = document.getElementById('sentence-area');
    sentenceArea.innerHTML = '<span class="sentence-prompt">Construye: "Yo leo un libro"</span>';
    
    document.getElementById('sentence-result').innerHTML = '';
}


// Sistema de audio para alfabeto turco
document.addEventListener('DOMContentLoaded', function() {
    const letterCards = document.querySelectorAll('.letter-card');
    
    letterCards.forEach(card => {
        const letter = card.dataset.letter;
        const audioIndicator = card.querySelector('.audio-indicator');
        
        if (!letter) return;
        
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', function() {
            const fileName = letter.toLowerCase();
            const audio = new Audio(`audios/${fileName}.MP3`);
            
            if (audioIndicator) {
                audioIndicator.style.background = '#3498db';
            }
            
            audio.play().catch(error => {
                // Intentar con minúsculas si falla
                const audioLowercase = new Audio(`audios/${fileName}.mp3`);
                audioLowercase.play().catch(err => {
                    console.error(`Error al reproducir audio para ${letter}:`, err);
                });
            });
            
            setTimeout(() => {
                if (audioIndicator) {
                    audioIndicator.style.background = '';
                }
            }, 1000);
        });
    });
});
