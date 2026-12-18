
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

let indices = [];

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const event = (box, idx) => {
  box.addEventListener("click", () => {
    BoxClicked(box, idx);
  });
};

boxes.forEach(event);

function BoxClicked(box, idx) {

  if (turnO) {
    box.innerText = "O";
    box.classList.add("o-color");
    turnO = false;

  } else {
    box.innerText = "X";
    box.classList.add("x-color");
    turnO = true;
  }

  box.disabled = true;
  indices.push(idx);

  if (indices.length == 7) {
    remove();
  }

  if (indices.length == 6) {
    blur();
  }

  let winner = checkWinner();

  if (winner) {
    msg.innerText = `Winner is ${winner}`;
    msgContainer.classList.remove("hide");
  }
}

function checkWinner() {
  for (let pattern of winPatterns) {

    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        return pos1Val;
      }
    }
  }
}

function blur() {
  let idx = indices.shift();
  boxes[idx].classList.add("fade");
  indices.unshift(idx);
}

function remove() {
  let idx = indices.shift();

  boxes[idx].innerText = "";
  boxes[idx].disabled = false;

  boxes[idx].classList.remove("fade");
  boxes[idx].classList.remove("x-color");
  boxes[idx].classList.remove("o-color");
}

const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
  indices.length = 0;
};

function enableBoxes() {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";

    box.classList.remove("fade");
    box.classList.remove("x-color");
    box.classList.remove("o-color");
  }
}

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
