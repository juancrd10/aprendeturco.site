// Configuración de la ruta de los archivos de audio
// Cambia esta ruta según donde tengas tus archivos de audio
const AUDIO_PATH = 'audios/'; // Por ejemplo: 'audios/', 'sounds/', etc.

// Extensión de los archivos de audio (cambia según tu formato)
const AUDIO_EXTENSION = '.mp3'; // Puede ser .wav, .ogg, etc.

class TurkishAlphabetPlayer {
    constructor() {
        this.currentAudio = null;
        this.letterCards = document.querySelectorAll('.letter-card');
        this.init();
    }

    init() {
        // Agregar eventos de click a cada carta de letra
        this.letterCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const letter = card.getAttribute('data-letter');
                this.playLetterSound(letter, card);
            });

            // Agregar efecto hover mejorado
            card.addEventListener('mouseenter', () => {
                this.addHoverEffect(card);
            });

            card.addEventListener('mouseleave', () => {
                this.removeHoverEffect(card);
            });
        });

        // Agregar soporte para navegación con teclado
        document.addEventListener('keydown', (e) => {
            this.handleKeyboard(e);
        });

        console.log('Alfabeto turco inicializado. Archivos de audio esperados en:', AUDIO_PATH);
    }

    playLetterSound(letter, cardElement) {
        try {
            // Detener audio anterior si está reproduciéndose
            if (this.currentAudio) {
                this.currentAudio.pause();
                this.currentAudio.currentTime = 0;
            }

            // Remover clase playing de todas las cartas
            this.letterCards.forEach(card => {
                card.classList.remove('playing');
            });

            // Crear nuevo objeto de audio
            const audioFile = `${AUDIO_PATH}${letter}${AUDIO_EXTENSION}`;
            this.currentAudio = new Audio(audioFile);

            // Agregar clase playing a la carta actual
            cardElement.classList.add('playing');

            // Configurar eventos del audio
            this.currentAudio.onloadstart = () => {
                console.log(`Cargando audio para la letra: ${letter}`);
            };

            this.currentAudio.oncanplay = () => {
                console.log(`Audio listo para la letra: ${letter}`);
            };

            this.currentAudio.onended = () => {
                cardElement.classList.remove('playing');
                console.log(`Reproducción completada para la letra: ${letter}`);
            };

            this.currentAudio.onerror = (error) => {
                cardElement.classList.remove('playing');
                console.error(`Error al cargar el audio para la letra ${letter}:`, error);
                this.showErrorFeedback(cardElement, letter);
            };

            // Reproducir el audio
            const playPromise = this.currentAudio.play();
            
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        console.log(`Reproduciendo audio para la letra: ${letter}`);
                    })
                    .catch(error => {
                        cardElement.classList.remove('playing');
                        console.error(`Error al reproducir el audio para la letra ${letter}:`, error);
                        this.showErrorFeedback(cardElement, letter);
                    });
            }

        } catch (error) {
            console.error(`Error general al reproducir la letra ${letter}:`, error);
            cardElement.classList.remove('playing');
            this.showErrorFeedback(cardElement, letter);
        }
    }
    addHoverEffect(cardElement) {
        cardElement.style.transform = 'translateY(-3px) scale(1.02)';
    }

    removeHoverEffect(cardElement) {
        if (!cardElement.classList.contains('playing')) {
            cardElement.style.transform = '';
        }
    }

    handleKeyboard(event) {
        // Mapeo de teclas del teclado a letras turcas
        const keyMap = {
            'a': 'a', 'b': 'b', 'c': 'c', 'd': 'd', 'e': 'e', 'f': 'f', 'g': 'g',
            'h': 'h', 'i': 'i', 'j': 'j', 'k': 'k', 'l': 'l', 'm': 'm', 'n': 'n',
            'o': 'o', 'p': 'p', 'r': 'r', 's': 's', 't': 't', 'u': 'u', 'v': 'v',
            'y': 'y', 'z': 'z'
        };

        const key = event.key.toLowerCase();
        if (keyMap[key]) {
            const targetCard = document.querySelector(`[data-letter="${keyMap[key]}"]`);
            if (targetCard) {
                this.playLetterSound(keyMap[key], targetCard);
                // Agregar efecto visual de "presionado"
                targetCard.style.transform = 'translateY(0px) scale(0.98)';
                setTimeout(() => {
                    targetCard.style.transform = '';
                }, 150);
            }
        }
    }

    // Método para reproducir todas las letras en secuencia
    async playAllLetters() {
        const letters = ['a', 'b', 'c', 'ç', 'd', 'e', 'f', 'g', 'ğ', 'h', 'ı', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'ö', 'p', 'r', 's', 'ş', 't', 'u', 'ü', 'v', 'y', 'z'];
        
        for (let i = 0; i < letters.length; i++) {
            const letter = letters[i];
            const card = document.querySelector(`[data-letter="${letter}"]`);
            if (card) {
                this.playLetterSound(letter, card);
                // Esperar un poco antes de la siguiente letra
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }
    }

    // Método para detener toda reproducción
    stopAllAudio() {
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.currentAudio.currentTime = 0;
        }
        this.letterCards.forEach(card => {
            card.classList.remove('playing');
        });
    }
}

// Agregar estilos CSS para la animación de shake (para errores)
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// Inicializar la aplicación cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    const alphabetPlayer = new TurkishAlphabetPlayer();
    
    // Hacer la instancia accesible globalmente para debugging
    window.alphabetPlayer = alphabetPlayer;
    
    // Agregar métodos de utilidad al objeto window para facilitar el uso
    window.playAllLetters = () => alphabetPlayer.playAllLetters();
    window.stopAllAudio = () => alphabetPlayer.stopAllAudio();
    
    console.log('Alfabeto turco cargado completamente!');
    console.log('Métodos disponibles: window.playAllLetters(), window.stopAllAudio()');
});

// Precargar algunos audios (opcional, para mejor rendimiento)
document.addEventListener('DOMContentLoaded', function() {
    const commonLetters = ['a', 'e', 'i', 'o', 'u']; // Vocales más comunes
    
    commonLetters.forEach(letter => {
        const audio = new Audio(`${AUDIO_PATH}${letter}${AUDIO_EXTENSION}`);
        audio.preload = 'auto';
        audio.load();
    });
});