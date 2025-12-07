function checkAnswer() {
    const answers = document.getElementsByName('answer');
    let selected = '';

    for (const answer of answers) {
        if (answer.checked) {
            selected = answer.value;
            break;
        }
    }

    const result = document.getElementById('result');

    if (!selected) {
        result.textContent = 'Please select an answer.';
    } else if (selected === 'paris') {
        result.textContent = 'Correct Answer!';
        result.style.color = "green";
    } else {
        result.textContent = 'Incorrect. Try again!';
        result.style.color = "red";
    }
}