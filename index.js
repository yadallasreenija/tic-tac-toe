// --- Start Screen ---
const startScreen = document.getElementById('start-screen');
const gameContainer = document.getElementById('game-container');
const pvpBtn = document.getElementById('pvp-btn');
const pvcBtn = document.getElementById('pvc-btn');
const restartBtn = document.getElementById('restart-btn');

let gameMode = 'pvp'; // default
let cells = [];
let statusText = null;
let board = [];
let currentPlayer = 'X';
let isGameActive = true;

// --- Start Screen Buttons ---
pvpBtn.addEventListener('click', () => {
  gameMode = 'pvp';
  startGame();
});

pvcBtn.addEventListener('click', () => {
  gameMode = 'pvc';
  startGame();
});

restartBtn.addEventListener('click', () => {
  location.reload(); // simple restart
});

// --- Start Game ---
function startGame() {
  startScreen.style.display = 'none';
  gameContainer.style.display = 'flex';
  
  cells = document.querySelectorAll('.cell');
  statusText = document.getElementById('status');
  board = Array(9).fill('');
  currentPlayer = 'X';
  isGameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;

  // Reset cells and add click listeners
  cells.forEach(cell => {
    cell.textContent = '';
    cell.removeEventListener('click', handleCellClick);
    cell.addEventListener('click', handleCellClick);
  });
}

// --- Winning Conditions ---
const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// --- Handle Cell Click ---
function handleCellClick(e) {
  const cell = e.target;
  const index = parseInt(cell.getAttribute('data-cell'));

  // Prevent invalid moves or clicks during computer's turn
  if (board[index] !== '' || !isGameActive || (gameMode === 'pvc' && currentPlayer === 'O')) return;

  makeMove(index, currentPlayer);

  if (!isGameActive) return;

  if (gameMode === 'pvc') {
    // Switch to computer turn
    currentPlayer = 'O';
    statusText.textContent = `Computer's turn`;
    setTimeout(() => {
      computerMove();
      if (isGameActive) {
        currentPlayer = 'X';
        statusText.textContent = `Player ${currentPlayer}'s turn`;
      }
    }, 500);
  } else {
    // PvP mode
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

// --- Make a Move ---
function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  checkWinner(player);
}

// --- Computer Move ---
function computerMove() {
  if (!isGameActive) return;

  const emptyCells = board
    .map((cell, idx) => cell === '' ? idx : null)
    .filter(idx => idx !== null);

  if (emptyCells.length === 0) return;

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex, 'O');
}

// --- Check Winner or Draw ---
function checkWinner(player) {
  let roundWon = false;

  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    if (gameMode === 'pvc') {
      statusText.textContent = player === 'X' ? 'Player X wins!' : 'Computer wins!';
    } else {
      statusText.textContent = player === 'X' ? 'Player X wins!' : 'Player O wins!';
    }
    isGameActive = false;
    return;
  }

  if (!board.includes('')) {
    statusText.textContent = "It's a draw!";
    isGameActive = false;
  }
}
