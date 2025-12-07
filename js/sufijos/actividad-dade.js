function checkDaDe() {
    const answers = {
        loc1: 'de',
        loc2: 'da',
        loc3: 'ta',
        loc4: 'da',
        loc5: 'de',
        loc6: 'te',
        loc7: 'ta'
    };

    let score = 0;
    let total = Object.keys(answers).length;

    for (let id in answers) {
        const input = document.getElementById(id);
        const userInput = input.value.trim().toLowerCase();
        if (userInput === answers[id]) {
            score++;
            input.style.borderColor = 'green';
        } else {
            input.style.borderColor = 'red';
        }
    }

    const resultDiv = document.getElementById('da-de-result');
    if (score === total) {
        resultDiv.innerHTML = `<span class="result correct">¡Perfecto! Todas correctas.</span>`;
    } else {
        resultDiv.innerHTML = `<span class="result incorrect">Has acertado ${score} de ${total}. Repasa la armonía vocálica para -da/-de.</span>`;
    }
}
