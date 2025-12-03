/*-------------------------------- Constants --------------------------------*/



/*---------------------------- Variables (state) ----------------------------*/

const state = {
  boredom: 0,
  hunger: 0,
  sleepiness: 0
};

let timer;
let gameOver;

/*------------------------ Cached Element References ------------------------*/

const boredomStatEl = document.getElementById('boredom-stat');
const hungerStatEl = document.getElementById('hunger-stat');
const sleepinessStatEl = document.getElementById('sleepiness-stat');
const playBtnEl = document.getElementById('play');
const feedBtnEl = document.getElementById('feed');
const sleepBtnEl = document.getElementById('sleep');
const gameMessageEl = document.getElementById('message');
const resetBtnEl = document.getElementById('restart');

/*-------------------------------- Functions --------------------------------*/
function init() {
  // Hide game over message and reset button
  gameMessageEl.classList.add('hidden');
  resetBtnEl.classList.add('hidden');
  
  // Reset all stats to 0
  state.boredom = 0;
  state.hunger = 0;
  state.sleepiness = 0;
  
  // Set game over to false
  gameOver = false;
  
  // Start the game timer
  timer = setInterval(runGame, 2000);
  
  // Render initial state
  render();
}

// Helper function to generate random number between 0 and 3
function getRandomNumber() {
  return Math.floor(Math.random() * 4); // Returns 0, 1, 2, or 3
}

// Update all state properties
function updateStates() {
  state.boredom += getRandomNumber();
  state.hunger += getRandomNumber();
  state.sleepiness += getRandomNumber();
}

// Check if game over conditions are met
function checkGameOver() {
  if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
    gameOver = true;
  }
}

// Main game loop
function runGame() {
  updateStates();
  checkGameOver();
  render();
}

// Render the current game state to the UI
function render() {
  // Update stat displays
  boredomStatEl.textContent = state.boredom;
  hungerStatEl.textContent = state.hunger;
  sleepinessStatEl.textContent = state.sleepiness;
  
  // Check if game is over
  if (gameOver) {
    clearInterval(timer);
    gameMessageEl.classList.remove('hidden');
    resetBtnEl.classList.remove('hidden');
  }
}

// Button click handlers
function playBtnClick() {
  state.boredom = 0;
  render();
}

function feedBtnClick() {
  state.hunger = 0;
  render();
}

function sleepBtnClick() {
  state.sleepiness = 0;
  render();

}
/*----------------------------- Event Listeners -----------------------------*/
playBtnEl.addEventListener('click', playBtnClick);
feedBtnEl.addEventListener('click', feedBtnClick);
sleepBtnEl.addEventListener('click', sleepBtnClick);
resetBtnEl.addEventListener('click', init);
init();
