// Rondas y palabras
const rounds = [
    { word:'MERHABA', translation:'Hola', hint:'Un saludo básico' },
    { word:'TEŞEKKÜR', translation:'Gracias', hint:'Cuando alguien te ayuda' },
    { word:'GÜZEL', translation:'Hermoso/a', hint:'Algo bonito' },
    { word:'KAHVE', translation:'Café', hint:'Bebida turca popular' },
    { word:'ÇİÇEK', translation:'Flor', hint:'Crece en el jardín' },
    { word:'ÖĞRETMEN', translation:'Profesor/a', hint:'Persona que enseña' },
    { word:'GÖKYÜZÜ', translation:'Cielo', hint:'Lo ves mirando arriba' },
];

let currentRound = 0;
let score = 0;
let showHint = false;

const lettersContainer = document.getElementById('letters');
const answerContainer = document.getElementById('answer');
const translationEl = document.getElementById('translation');
const roundNameEl = document.getElementById('roundName');
const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');
const hintBtn = document.getElementById('hintBtn');
const hintText = document.getElementById('hintText');
const checkBtn = document.getElementById('checkBtn');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const resultEl = document.getElementById('result');

// Inicializar ronda
function startRound() {
    lettersContainer.innerHTML='';
    answerContainer.innerHTML='';
    resultEl.textContent='';
    showHint=false;
    hintText.textContent='';
    checkBtn.style.display='inline-block';
    nextBtn.style.display='none';
    
    const round = rounds[currentRound];
    roundNameEl.textContent = `Ronda ${currentRound+1}`;
    translationEl.textContent = round.translation;

    let letters = round.word.split('');
    const extraLetters = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'.split('');
    for(let i=0;i<4;i++){
        letters.push(extraLetters[Math.floor(Math.random()*extraLetters.length)]);
    }
    letters = shuffleArray(letters);

    letters.forEach((letter,index)=>{
        const div=document.createElement('div');
        div.className='letter';
        div.textContent=letter;
        div.draggable=true;
        div.id='letter-'+index;
        div.addEventListener('dragstart',drag);
        lettersContainer.appendChild(div);
    });

    progressEl.style.width=`${(currentRound/rounds.length)*100}%`;
}

// Mezclar array
function shuffleArray(array){ return array.sort(()=>Math.random()-0.5); }

// Drag & Drop
function allowDrop(ev){ ev.preventDefault(); }
function drag(ev){ ev.dataTransfer.setData("text",ev.target.id); }
function dropAnswer(ev){ ev.preventDefault(); const id=ev.dataTransfer.getData("text"); const el=document.getElementById(id); if(el.parentNode!==answerContainer) answerContainer.appendChild(el); }
function dropLetter(ev){ ev.preventDefault(); const id=ev.dataTransfer.getData("text"); const el=document.getElementById(id); if(el.parentNode!==lettersContainer) lettersContainer.appendChild(el); }

// Pista
hintBtn.addEventListener('click',()=>{
    if(!showHint){
        showHint=true;
        hintText.textContent=rounds[currentRound].hint;
        score-=20; if(score<0)score=0;
        scoreEl.textContent=score;
    } else {
        showHint=false;
        hintText.textContent='';
    }
});

// Verificar
checkBtn.addEventListener('click',()=>{
    const userWord=Array.from(answerContainer.children).map(div=>div.textContent).join('');
    const correctWord=rounds[currentRound].word;
    if(userWord===correctWord){
        const points=100;
        score+=points; scoreEl.textContent=score;
        resultEl.style.color='green';
        resultEl.textContent=`¡Correcto! +${points} pts`;
    } else {
        resultEl.style.color='red';
        resultEl.textContent=`Incorrecto. La palabra era ${correctWord}`;
    }
    checkBtn.style.display='none';
    nextBtn.style.display='inline-block';
});

// Siguiente ronda
nextBtn.addEventListener('click',()=>{
    currentRound++;
    if(currentRound<rounds.length){
        startRound();
    } else {
        resultEl.style.color='blue';
        resultEl.textContent=`¡Juego terminado! Puntuación total: ${score} pts`;
        nextBtn.style.display='none';
        progressEl.style.width='100%';
        lettersContainer.innerHTML='';
        answerContainer.innerHTML='';
    }
});

// Volver a actividades
backBtn.addEventListener('click',()=>{ window.location.href='actividades.html'; });

// Iniciar primera ronda
startRound();
