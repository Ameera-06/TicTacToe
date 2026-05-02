const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const overlay = document.getElementById("overlay");
const resultText = document.getElementById("resultText");
const newGameBtn = document.getElementById("newGameBtn");
const restartBtn = document.getElementById("restartBtn");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

function renderBoard() {
    boardEl.innerHTML = "";

    board.forEach((cell, index) => {
        const div = document.createElement("div");
        div.className = "cell";
        div.innerText = cell;
        div.addEventListener("click", () => handleMove(index));
        boardEl.appendChild(div);
    });
}

function handleMove(index) {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    renderBoard();

    const winPattern = checkWinner();

    if (winPattern) {
        highlightWin(winPattern);
        setTimeout(() => {
            showResult(`Player ${currentPlayer} Wins`);
        }, 500);
        return;
    }

    if (board.every(cell => cell !== "")) {
        setTimeout(() => {
            showResult("Draw Game");
        }, 300);
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusEl.innerText = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    for (let pattern of wins) {
        if (pattern.every(i => board[i] === currentPlayer)) {
            return pattern;
        }
    }
    return null;
}

function highlightWin(pattern) {
    const cells = document.querySelectorAll(".cell");

    pattern.forEach(index => {
        cells[index].classList.add("win");
    });

    gameActive = false;
}

function showResult(message) {
    resultText.innerText = message;
    overlay.style.display = "flex";
}

function resetGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameActive = true;
    statusEl.innerText = "Player X's turn";
    overlay.style.display = "none";
    renderBoard();
}

newGameBtn.addEventListener("click", resetGame);
restartBtn.addEventListener("click", resetGame);

renderBoard();