let playerScore = 0;
let computerScore = 0;

const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');
const choiceButtons = document.querySelectorAll('.choice-btn');

const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const roundResultDisplay = document.getElementById('round-result');
const gameOverDisplay = document.getElementById('game-over-msg');
const resetBtn = document.getElementById('reset-btn');

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors']
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        return `It's a tie both choose ${playerSelection}`;
    }
    if (
        (playerSelection === 'rock' && computerSelection === 'scissors') ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === 'scissors' && computerSelection === 'paper')
    ) {
        playerScore++
        return `You Win! ${playerSelection} beats ${computerSelection}.`;
    }
    else {
        computerScore++;
        return `You lose! ${computerSelection} beats ${playerSelection}.`;
    }
}
function gameHandler(playerSelection) {
    const computerSelection = getComputerChoice();
    const resultMessage = playRound(playerSelection, computerSelection);

    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    roundResultDisplay.textContent = resultMessage;

    if (playerScore === 5 || computerScore === 5) {
        endGame();
    }
}

function endGame() {
    choiceButtons.forEach(button => button.disabled = true);

    if (playerScore === 5) {
        gameOverDisplay.textContent = "🏆 Congratulations! You won the game!";
    } else {
        gameOverDisplay.textContent = "🤖 Game Over! The computer won!";
    }
    resetBtn.classList.remove('hidden');
}
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;
    roundResultDisplay.textContent = "Choose your weapon to start playing!";
    gameOverDisplay.textContent = '';
    choiceButtons.forEach(button => button.disabled = false);
    resetBtn.classList.add('hidden');
}

rockBtn.addEventListener('click', () => gameHandler('rock'));
paperBtn.addEventListener('click', () => gameHandler('paper'));
scissorsBtn.addEventListener('click', () => gameHandler('scissors'));
resetBtn.addEventListener('click', resetGame);
