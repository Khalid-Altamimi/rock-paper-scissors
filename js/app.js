const choices = ['rock', 'paper', 'scissors'];

let playerChoice;
let computerChoice;
let msg;

const resetGame = () => {
  playerChoice = null;
  computerChoice = null;
  msg = '';
  console.log("reset")
}

const resultDisplayEl = document.querySelector('#result-display');

const getPlayerChoice = (event) => {
  playerChoice = event.target.id;
};
const getComputerChoice = () => {
  const randomIndex = Math.floor(Math.random() * choices.length);
  computerChoice = choices[randomIndex];
};

const compare = () => {
  if (playerChoice === computerChoice) {
    msg = 'You tied!';
  } else if (playerChoice === choices[0] && computerChoice === choices[2]) {
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[1] && computerChoice === choices[0]) {
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[2] && computerChoice === choices[1]) {
    msg = 'Congrats! You win!';
  } else {
    msg = 'You loooooose! Try again?';
  }
};

const render = () => {
  resultDisplayEl.textContent = `You chose ${playerChoice} and the computer chose ${computerChoice}. ${msg}`
}
const play = (event) => {
  getPlayerChoice(event);
  console.log(playerChoice);
  getComputerChoice();
  compare();
  render();
}
document.querySelector('#rock').addEventListener('click', play);
document.querySelector('#paper').addEventListener('click', play);
document.querySelector('#scissors').addEventListener('click', play);
document.querySelector('#resetButton').addEventListener('click', resetGame);





