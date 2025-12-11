let cells = document.querySelectorAll(".cell");
let msg = document.getElementById("msg");
let resetBtn = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
let vsAI = false;

const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

document.getElementById("pvp").onclick = () => start(false);
document.getElementById("ai").onclick = () => start(true);

function start(aiMode) {
    vsAI = aiMode;
    board = ["","","","","","","","",""];
    currentPlayer = "X";
    gameOver = false;
    msg.textContent = "Player X's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.onclick = () => handleClick(cell);
    });
}

function handleClick(cell) {
    let id = cell.dataset.id;

    if (board[id] !== "" || gameOver) return;

    board[id] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWin(currentPlayer)) {
        msg.textContent = currentPlayer + " Wins!";
        gameOver = true;
        return;
    }

    if (!board.includes("")) {
        msg.textContent = "Draw!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    msg.textContent = "Player " + currentPlayer + "'s Turn";

    if (vsAI && currentPlayer === "O") {
        setTimeout(aiMove, 400);
    }
}

function aiMove() {
    // 1. AI tries to win
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";
            if (checkWin("O")) {
                placeAI(i);
                return;
            }
            board[i] = "";
        }
    }

    // 2. AI picks a random move
    let empty = [];
    board.forEach((val, idx) => {
        if (val === "") empty.push(idx);
    });

    let randomIndex = empty[Math.floor(Math.random() * empty.length)];
    placeAI(randomIndex);
}

function placeAI(i) {
    board[i] = "O";
    document.querySelector(`[data-id='${i}']`).textContent = "O";

    if (checkWin("O")) {
        msg.textContent = "O Wins!";
        gameOver = true;
        return;
    }

    currentPlayer = "X";
    msg.textContent = "Player X's Turn";
}

function checkWin(player) {
    return wins.some(pattern =>
        pattern.every(i => board[i] === player)
    );
}

resetBtn.onclick = () => start(vsAI);