const rounds = [
    { 
        turkish:['İlkbahar','Yaz','Sonbahar','Kış'], 
        spanish:['Primavera','Verano','Otoño','Invierno'] 
    },
    { 
        turkish:['Sıcak','Soğuk','Rüzgar','Yağmur'], 
        spanish:['Caliente','Frío','Viento','Lluvia'] 
    },
    { 
        turkish:['Kar','Güneş','Bulut','Fırtına'], 
        spanish:['Nieve','Sol','Nube','Tormenta'] 
    },
    { 
        turkish:['Nem','Don','Sis','Gök gürültüsü'], 
        spanish:['Humedad','Helada','Niebla','Trueno'] 
    },
    { 
        turkish:['Şimşek','Hava','Sıcaklık','Mevsim'], 
        spanish:['Relámpago','Clima','Temperatura','Estación'] 
    },
    { 
        turkish:['Yazlık','Kışlık','Ilık','Serin'], 
        spanish:['De verano','De invierno','Templado','Fresco'] 
    }
];

let currentRound=0, score=0, selectedTurkish=null, mistakes=0;

const turkishList=document.getElementById('turkish-list');
const spanishList=document.getElementById('spanish-list');
const resultMessage=document.getElementById('result-message');
const scoreDisplay=document.getElementById('score');
const nextBtn=document.getElementById('nextBtn');
const backBtn=document.getElementById('backBtn');
const roundNum=document.getElementById('roundNum');
const totalRounds=document.getElementById('totalRounds');

totalRounds.innerText=rounds.length;

function shuffleArray(arr){ return arr.sort(()=>Math.random()-0.5); }

function startRound(){
    turkishList.innerHTML='';
    spanishList.innerHTML='';
    resultMessage.innerText='';
    nextBtn.style.display='none';
    selectedTurkish=null;
    mistakes=0;
    roundNum.innerText=currentRound+1;

    if(currentRound>=rounds.length){
        resultMessage.innerText=`🎉 ¡Se terminó la actividad! Tu puntaje: ${score}`;
        nextBtn.style.display='none';
        return;
    }

    const round = rounds[currentRound];
    const turkishShuffled = shuffleArray([...round.turkish]);
    const spanishShuffled = shuffleArray([...round.spanish]);

    turkishShuffled.forEach(word=>{
        const li=document.createElement('li');
        li.innerText=word;
        li.addEventListener('click',()=> selectTurkish(word, li));
        turkishList.appendChild(li);
    });

    spanishShuffled.forEach(word=>{
        const li=document.createElement('li');
        li.innerText=word;
        li.addEventListener('click',()=> selectSpanish(word, li));
        spanishList.appendChild(li);
    });
}

function selectTurkish(word, li){
    if(li.classList.contains('matched')) return;
    if(selectedTurkish){ selectedTurkish.li.classList.remove('selected'); }
    selectedTurkish={word, li};
    li.classList.add('selected');
}

function selectSpanish(word, li){
    if(!selectedTurkish) return;
    const round = rounds[currentRound];
    const indexTurkish = round.turkish.indexOf(selectedTurkish.word);
    const correctSpanish = round.spanish[indexTurkish];

    if(word===correctSpanish){
        resultMessage.innerText='✅ ¡Correcto!';
        selectedTurkish.li.classList.add('matched');
        selectedTurkish.li.classList.remove('selected');
        li.classList.add('matched');
        score += 100 - mistakes*20;
        scoreDisplay.innerText=score;
    } else {
        resultMessage.innerText='❌ ¡Incorrecto!';
        mistakes++;
        selectedTurkish.li.classList.remove('selected');
    }
    selectedTurkish=null;

    if(document.querySelectorAll('li.matched').length === round.turkish.length*2){
        nextBtn.style.display='inline-block';
    }
}

nextBtn.addEventListener('click',()=>{
    currentRound++;
    startRound();
});

startRound();