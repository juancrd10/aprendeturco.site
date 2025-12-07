function checkPlurals() {
    const answers = {
        'plural1': 'ler',
        'plural2': 'lar',
        'plural3': 'ler',
        'plural4' : 'ler',
        'plural5' : 'lar'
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
    
    const result = document.getElementById('plural-result');
    if (correct === total) {
        result.innerHTML = '<div class="result correct">¡Excelente! Entiendes la armonía vocálica para plurales.</div>';
    } else {
        result.innerHTML = `<div class="result incorrect">Tienes ${correct} de ${total} correctas. Recuerda la armonía vocálica.</div>`;
    }
}