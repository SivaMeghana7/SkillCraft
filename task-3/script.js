let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let winningPatterns = [
  [0,1,2], [3,4,5], [6,7,8], 
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];
function handleClick(index) {
  if (board[index] !== "") return;
  board[index] = currentPlayer;
  document.getElementsByClassName("cell")[index].innerText = currentPlayer;
  if (checkWinner()) {
    document.getElementById("status").innerText = currentPlayer + " Wins!";
    return;
  }
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  document.getElementById("status").innerText = "Player " + currentPlayer + " Turn";
}
function checkWinner() {
  for (let pattern of winningPatterns) {
    let [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return true;
    }
  }
  return false;
}
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  let cells = document.getElementsByClassName("cell");
  for (let cell of cells) {
    cell.innerText = "";
  }
  document.getElementById("status").innerText = "Player X Turn";
}