let userScore = 0;
let cpuScore = 0;
const userScore_span = document.getElementById("user-score");
const cpuScore_span = document.getElementById("cpu-score");
const result_p = document.querySelector(".result > p");
const rock_div = document.getElementById("r");
const paper_div = document.getElementById("p");
const scissors_div = document.getElementById("s");
function getCpuChoice() {
    const randomIndex = Math.floor(Math.random()*3);
    let choices = ['Rock', 'Paper', 'Scissors'];
    return choices[randomIndex];
}
function win(userChoice, cpuChoice) {
    userScore++;
    userScore_span.innerHTML = userScore;
    cpuScore_span.innerHTML = cpuScore;
    result_p.innerHTML = `${userChoice} beats ${cpuChoice}. You win!`;
}
function lose(userChoice, cpuChoice) {
    cpuScore++;
    userScore_span.innerHTML = userScore;
    cpuScore_span.innerHTML = cpuScore;
    result_p.innerHTML = `${cpuChoice} beats ${userChoice}. You lose!`;
}
function draw(userChoice, cpuChoice) {
    result_p.innerHTML = `Both chose ${userChoice}. It's a draw!`;
}
function game(userChoice) {
    const cpuChoice = getCpuChoice();
    switch (userChoice + cpuChoice) {
        case 'RockScissors':
        case 'PaperRock':
        case 'ScissorsPaper':
            win(userChoice, cpuChoice);
            break;
        case 'RockPaper':
        case 'PaperScissors':
        case 'ScissorsRock':
            lose(userChoice, cpuChoice);
            break;
        default:
            draw(userChoice, cpuChoice);
    }
}
function main() {
    rock_div.addEventListener('click', function() {
        game('Rock');
    });
    paper_div.addEventListener('click', function() {
        game('Paper');
    });
    scissors_div.addEventListener('click', function() {
        game('Scissors');
    });
}
main();