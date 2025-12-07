// Todas las letras del alfabeto turco con sus audios
const rounds = [
    { letter: 'A', audio: 'audios/a.MP3' },
    { letter: 'B', audio: 'audios/b.MP3' },
    { letter: 'C', audio: 'audios/c.MP3' },
    { letter: 'Ç', audio: 'audios/ç.MP3' },
    { letter: 'D', audio: 'audios/d.MP3' },
    { letter: 'E', audio: 'audios/e.MP3' },
    { letter: 'F', audio: 'audios/f.MP3' },
    { letter: 'G', audio: 'audios/g.MP3' },
    { letter: 'Ğ', audio: 'audios/ğ.MP3' },
    { letter: 'H', audio: 'audios/h.MP3' },
    { letter: 'I', audio: 'audios/ı.MP3' },
    { letter: 'İ', audio: 'audios/İ.MP3' },
    { letter: 'J', audio: 'audios/j.MP3' },
    { letter: 'K', audio: 'audios/k.MP3' },
    { letter: 'L', audio: 'audios/l.MP3' },
    { letter: 'M', audio: 'audios/m.MP3' },
    { letter: 'N', audio: 'audios/n.MP3' },
    { letter: 'O', audio: 'audios/o.MP3' },
    { letter: 'Ö', audio: 'audios/ö.MP3' },
    { letter: 'P', audio: 'audios/p.MP3' },
    { letter: 'R', audio: 'audios/r.MP3' },
    { letter: 'S', audio: 'audios/s.MP3' },
    { letter: 'Ş', audio: 'audios/ş.MP3' },
    { letter: 'T', audio: 'audios/t.MP3' },
    { letter: 'U', audio: 'audios/u.MP3' },
    { letter: 'Ü', audio: 'audios/ü.MP3' },
    { letter: 'V', audio: 'audios/v.MP3' },
    { letter: 'Y', audio: 'audios/y.MP3' },
    { letter: 'Z', audio: 'audios/z.MP3' },
];

// Variables
let currentRound = 0;
let score = 0;

const currentLetterDisplay = document.getElementById('currentLetterDisplay');
const scoreEl = document.getElementById('score');
const playSoundBtn = document.getElementById('playSoundBtn');
const letterInput = document.getElementById('letterInput');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const roundNameEl = document.getElementById('roundName');
const resultEl = document.getElementById('result');

// Inicia la ronda
function startRound() {
    letterInput.value = '';
    resultEl.textContent = '';
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'inline-block';
    letterInput.style.display = 'inline-block';

    // Selecciona la letra aleatoriamente para cada ronda
    currentRound = Math.floor(Math.random() * rounds.length);
    const round = rounds[currentRound];
    roundNameEl.textContent = `Ronda ${currentRound + 1}`;
    currentLetterDisplay.textContent = '?';
}

// Reproducir audio
playSoundBtn.addEventListener('click', () => {
    const round = rounds[currentRound];
    const audio = new Audio(round.audio);
    audio.play();
});

// Verificar letra
submitBtn.addEventListener('click', () => {
    const userLetter = letterInput.value.toUpperCase();
    const correctLetter = rounds[currentRound].letter.toUpperCase();
    if (userLetter === correctLetter) {
        score += 10;
        scoreEl.textContent = score;
        resultEl.style.color = 'green';
        resultEl.textContent = `¡Correcto! +10 pts`;
        currentLetterDisplay.textContent = correctLetter;
    } else {
        resultEl.style.color = 'red';
        resultEl.textContent = `Incorrecto. Era ${correctLetter}`;
        currentLetterDisplay.textContent = correctLetter;
    }
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline-block';
});

// Siguiente ronda
nextBtn.addEventListener('click', () => {
    startRound();
    resultEl.textContent = '';
});

// Volver atrás
backBtn.addEventListener('click', () => { window.location.href = 'actividades.html'; });

// Inicia primera ronda
startRound();
