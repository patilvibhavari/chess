
// ==========================================
// CHESS ARENA - COMPLETE JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// 2. LOGIN AND SIGNUP POPUP

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const authModal = document.getElementById("authModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubmit = document.getElementById("modalSubmit");

loginBtn.addEventListener("click", function () {
    modalTitle.textContent = "Welcome Back!";
    authModal.style.display = "flex";
});

signupBtn.addEventListener("click", function () {
    modalTitle.textContent = "Create Your Account";
    authModal.style.display = "flex";
});

closeModal.addEventListener("click", function () {
    authModal.style.display = "none";
});

modalSubmit.addEventListener("click", function () {
    alert("This is a demo login form!");
    authModal.style.display = "none";
});

window.addEventListener("click", function (event) {
    if (event.target === authModal) {
        authModal.style.display = "none";
    }
});


// 3. CHESS GAME SETUP

const chess = new Chess();

const board = document.getElementById("chessboard");
const boardMessage = document.getElementById("boardMessage");

const resetBoard = document.getElementById("resetBoard");
const computerBtn = document.getElementById("computerBtn");

let selectedSquare = null;
let gameMode = "two";
let gameRecorded = false;


// 4. SCOREBOARD VARIABLES

let whiteWins = 0;
let blackWins = 0;
let draws = 0;

const whiteScoreDisplay = document.getElementById("whiteScore");
const blackScoreDisplay = document.getElementById("blackScore");
const drawScoreDisplay = document.getElementById("drawScore");


// 5. CHESS PIECES

const pieces = {
    w: {
        k: "♔",
        q: "♕",
        r: "♖",
        b: "♗",
        n: "♘",
        p: "♙"
    },

    b: {
        k: "♚",
        q: "♛",
        r: "♜",
        b: "♝",
        n: "♞",
        p: "♟"
    }
};


// 6. DISPLAY SCOREBOARD

function updateScoreboard() {
    whiteScoreDisplay.textContent = whiteWins;
    blackScoreDisplay.textContent = blackWins;
    drawScoreDisplay.textContent = draws;
}


// 7. UPDATE GAME STATUS

function updateStatus() {

    if (chess.in_checkmate()) {

        const winner = chess.turn() === "w" ? "Black" : "White";

        boardMessage.textContent =
            "Checkmate! " + winner + " wins!";

        if (!gameRecorded) {

            if (winner === "White") {
                whiteWins++;
            } else {
                blackWins++;
            }

            gameRecorded = true;
            updateScoreboard();
        }

    } else if (chess.in_draw()) {

        boardMessage.textContent = "Game drawn!";

        if (!gameRecorded) {
            draws++;
            gameRecorded = true;
            updateScoreboard();
        }

    } else if (chess.in_check()) {

        boardMessage.textContent =
            (chess.turn() === "w" ? "White" : "Black") +
            " is in check!";

    } else {

        boardMessage.textContent =
            (chess.turn() === "w" ? "White" : "Black") +
            " to move";
    }
}


// 8. DISPLAY CHESSBOARD

function renderBoard() {

    board.innerHTML = "";

    const position = chess.board();

    let legalMoves = [];

    if (selectedSquare) {
        legalMoves = chess.moves({
            square: selectedSquare,
            verbose: true
        });
    }

    for (let row = 0; row < 8; row++) {

        for (let col = 0; col < 8; col++) {

            const squareName =
                "abcdefgh"[col] + (8 - row);

            const piece = position[row][col];

            const square = document.createElement("div");

            square.classList.add("square");

            // Chessboard colours

            if ((row + col) % 2 === 0) {
                square.classList.add("light");
            } else {
                square.classList.add("dark");
            }

            // Highlight selected square

            if (selectedSquare === squareName) {
                square.classList.add("selected");
            }

            // Highlight legal moves

            if (
                legalMoves.some(move => move.to === squareName)
            ) {
                square.classList.add("target");
            }

            // Display black and white pieces separately

            if (piece) {

                const pieceElement = document.createElement("span");

                pieceElement.textContent =
                    pieces[piece.color][piece.type];

                if (piece.color === "w") {

                    pieceElement.classList.add("white-piece");

                } else {

                    pieceElement.classList.add("black-piece");
                }

                square.appendChild(pieceElement);
            }

            // Square click event

            square.addEventListener("click", function () {
                handleSquareClick(squareName);
            });

            board.appendChild(square);
        }
    }
}


// 9. HANDLE PLAYER MOVES

function handleSquareClick(squareName) {

    if (chess.game_over()) {
        boardMessage.textContent =
            "Game over! Press Reset to play again.";
        return;
    }

    // Player cannot move during computer's turn

    if (gameMode === "computer" && chess.turn() === "b") {
        return;
    }

    const piece = chess.get(squareName);

    // Select a piece

    if (selectedSquare === null) {

        if (piece && piece.color === chess.turn()) {

            selectedSquare = squareName;

            renderBoard();

            boardMessage.textContent =
                "Choose a highlighted square.";

        } else {

            boardMessage.textContent =
                "Select your own chess piece.";
        }

        return;
    }

    // Select another piece of the same colour

    if (piece && piece.color === chess.turn()) {

        selectedSquare = squareName;

        renderBoard();

        boardMessage.textContent = "Piece selected.";

        return;
    }

    // Make the move

    const move = chess.move({
        from: selectedSquare,
        to: squareName,
        promotion: "q"
    });

    selectedSquare = null;

    // Check whether the move is legal

    if (move === null) {

        boardMessage.textContent =
            "Illegal move! Try another square.";

        renderBoard();

        return;
    }

    renderBoard();

    updateStatus();

    // Computer plays after the player

    if (
        gameMode === "computer" &&
        !chess.game_over()
    ) {

        boardMessage.textContent =
            "Computer is thinking...";

        setTimeout(computerMove, 500);
    }
}


// 10. COMPUTER MOVE

function computerMove() {

    if (chess.game_over()) {
        updateStatus();
        return;
    }

    const possibleMoves = chess.moves({
        verbose: true
    });

    if (possibleMoves.length === 0) {
        updateStatus();
        return;
    }

    // Computer chooses a random legal move

    const randomMove =
        possibleMoves[
            Math.floor(Math.random() * possibleMoves.length)
        ];

    chess.move({
        from: randomMove.from,
        to: randomMove.to,
        promotion: "q"
    });

    renderBoard();

    updateStatus();
}


// 11. PLAY WITH COMPUTER BUTTON

computerBtn.addEventListener("click", function () {

    chess.reset();

    selectedSquare = null;
    gameRecorded = false;

    if (gameMode === "two") {

        gameMode = "computer";

        computerBtn.textContent =
            "👥 Switch to Two Players";

        boardMessage.textContent =
            "Computer Mode! You play White.";

    } else {

        gameMode = "two";

        computerBtn.textContent =
            "🤖 Play with Computer";

        boardMessage.textContent =
            "Two Player Mode activated!";
    }

    renderBoard();

    updateStatus();
});


// 12. RESET BUTTON

resetBoard.addEventListener("click", function () {

    chess.reset();

    selectedSquare = null;
    gameRecorded = false;

    renderBoard();

    updateStatus();
});


// 13. FEATURE CARD INTERACTIONS

const featureCards =
    document.querySelectorAll(".feature-card");

featureCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const featureName =
            card.querySelector("h3").textContent;

        alert(featureName + " feature coming soon!");

    });

});


// 14. START GAME

renderBoard();

updateStatus();

updateScoreboard();
