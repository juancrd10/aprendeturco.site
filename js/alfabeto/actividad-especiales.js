// Letras especiales con audios
let rounds = [
    { letter: 'Ç', audio: 'audios/ç.MP3' },
    { letter: 'Ğ', audio: 'audios/ğ.MP3' },
    { letter: 'I', audio: 'audios/ı.MP3' },
    { letter: 'Ö', audio: 'audios/ö.MP3' },
    { letter: 'Ş', audio: 'audios/ş.MP3' },
    { letter: 'Ü', audio: 'audios/ü.MP3' }
];

let usedRounds = [];
let currentRound = null;
let score = 0;

const currentLetterDisplay = document.getElementById('currentLetterDisplay');
const scoreEl = document.getElementById('score');
const playSoundBtn = document.getElementById('playSoundBtn');
const letterInput = document.getElementById('letterInput');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const resultEl = document.getElementById('result');

// Inicia nueva ronda
function startRound() {
    if (usedRounds.length === rounds.length) {
        // Actividad terminada
        currentLetterDisplay.textContent = '✅';
        letterInput.style.display = 'none';
        submitBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        playSoundBtn.style.display = 'none';
        resultEl.style.color = '#333';
        resultEl.style.fontSize = '1.2rem';
        resultEl.textContent = `¡Se terminó la actividad! Tu puntaje final: ${score} pts`;
        backBtn.style.display = 'block';
        return;
    }

    // Escoger letra aleatoria que no se haya usado
    let availableRounds = rounds.filter((r, i) => !usedRounds.includes(i));
    currentRound = Math.floor(Math.random() * availableRounds.length);
    let roundIndex = rounds.indexOf(availableRounds[currentRound]);

    currentRound = { ...rounds[roundIndex], index: roundIndex };

    currentLetterDisplay.textContent = '?';
    letterInput.value = '';
    letterInput.style.display = 'inline-block';
    submitBtn.style.display = 'inline-block';
    nextBtn.style.display = 'none';
    playSoundBtn.style.display = 'inline-block';
    resultEl.textContent = '';
}

// Reproducir audio
playSoundBtn.addEventListener('click', () => {
    if (!currentRound) return;
    const audio = new Audio(currentRound.audio);
    audio.play();
});

// Verificar letra
submitBtn.addEventListener('click', () => {
    const userLetter = letterInput.value.toUpperCase();
    const correctLetter = currentRound.letter.toUpperCase();
    if (userLetter === correctLetter) {
        score += 10;
        scoreEl.textContent = score;
        resultEl.style.color = 'green';
        resultEl.textContent = `¡Correcto! +10 pts`;
    } else {
        resultEl.style.color = 'red';
        resultEl.textContent = `Incorrecto. Era ${correctLetter}`;
    }
    currentLetterDisplay.textContent = currentRound.letter;
    usedRounds.push(currentRound.index);

    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline-block';
});

// Siguiente ronda
nextBtn.addEventListener('click', startRound);

// Volver a actividades
backBtn.addEventListener('click', () => { window.location.href = 'actividades.html'; });

// Al iniciar esconder el backBtn hasta que termine
backBtn.style.display = 'none';

// Primera ronda
startRound();
