let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#Reset");
let newbutton = document.querySelector("#newbutton");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let friendMode = document.querySelector("#friendMode");
let computerMode = document.querySelector("#computerMode");

let turno = true;          // Used in Friend Mode
let playWithComputer = false;
let playerTurn = true;     // Used in Computer Mode

const win = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

// Friend Mode
friendMode.addEventListener("click", () => {
    playWithComputer = false;
    resetGame();
});

// Computer Mode
computerMode.addEventListener("click", () => {
    playWithComputer = true;
    resetGame();
});

// Box Click
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (box.innerText !== "")
            return;

        // ---------------- COMPUTER MODE ----------------

        if (playWithComputer) {

            if (!playerTurn)
                return;

            box.innerText = "O";
            box.disabled = true;

            if (checkWinner())
                return;

            if (checkDraw())
                return;

            playerTurn = false;

            setTimeout(computerMove, 500);
        }

        // ---------------- FRIEND MODE ----------------

        else {

            if (turno) {

                box.innerText = "O";
                turno = false;

            } else {

                box.innerText = "X";
                turno = true;

            }

            box.disabled = true;

            checkWinner();
            checkDraw();
        }

    });

});

// ---------------- COMPUTER MOVE ----------------

function computerMove() {

    let empty = [];

    boxes.forEach((box, index) => {

        if (box.innerText === "") {
            empty.push(index);
        }

    });

    if (empty.length === 0)
        return;

    let random = empty[Math.floor(Math.random() * empty.length)];

    boxes[random].innerText = "X";
    boxes[random].disabled = true;

    if (checkWinner())
        return;

    if (checkDraw())
        return;

    playerTurn = true;
}

// ---------------- CHECK WINNER ----------------

function checkWinner() {

    for (let pattern of win) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {

            if (pos1 === pos2 && pos2 === pos3) {

                showWinner(pos1);

                return true;
            }

        }

    }

    return false;
}

// ---------------- DRAW ----------------

function checkDraw() {

    let draw = true;

    boxes.forEach((box) => {

        if (box.innerText === "") {
            draw = false;
        }

    });

    if (draw) {

        msg.innerText = "😄 Match Draw!";
        msgcontainer.classList.remove("hide");

        disableBoxes();

        return true;
    }

    return false;
}

// ---------------- SHOW WINNER ----------------

function showWinner(winner) {

    if (playWithComputer) {

        if (winner === "O") {
            msg.innerText = "🎉 You Win!";
        } else {
            msg.innerText = "🤖 Computer Wins!";
        }

    } else {

        msg.innerText = `🎉 Player ${winner} Wins!`;

    }

    msgcontainer.classList.remove("hide");

    disableBoxes();
}

// ---------------- DISABLE ----------------

function disableBoxes() {

    boxes.forEach((box) => {

        box.disabled = true;

    });

}
function enableBoxes() {

    boxes.forEach((box) => {

        box.disabled = false;
        box.innerText = "";

    });

}

function resetGame() {

    turno = true;
    playerTurn = true;

    enableBoxes();

    msgcontainer.classList.add("hide");

}

newbutton.addEventListener("click", resetGame);

reset.addEventListener("click", resetGame);
