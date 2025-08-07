const board = document.querySelector(".board");
const message = document.querySelector(".message");
const reset = document.querySelector('.reset')
let playerTurn = 1;
let rows = 6;
let cols = 7;
let grid = Array.from({ length: rows }, () => Array(cols).fill(0));

document.addEventListener("DOMContentLoaded", () => {
  game();
});

let game = () => {
  board.innerHTML = "";
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let cell = document.createElement("div");
      cell.id = `${i}-${j}`;
      cell.classList.add("cell");
      board.appendChild(cell);
    }
  }
};

let resetGame = () => {
  grid = Array.from({ length: rows }, () => Array(cols).fill(0));

  playerTurn = 1;

  message.classList.remove("winner")
  message.textContent = ""
  game();

  document.querySelectorAll(".cell").forEach((cell) => {
    cell.classList.remove("player1", "player2", "win");

    board.addEventListener("click", handleClick);
  });
};

const handleClick = (e) => {
  const [row, col] = e.target.id.split("-").map(Number);
  if (isNaN(row) || isNaN(col)) return;

  for (let i = rows - 1; i >= 0; i--) {
    if (grid[i][col] === 0) {
      grid[i][col] = playerTurn;
      const cellDiv = document.getElementById(`${i}-${col}`);
      // cellDiv.classList.add(playerTurn === 1 ? "player1" : "player2")
      const playerClass = playerTurn === 1 ? "player1" : "player2";
      cellDiv.classList.add(playerClass, "drop");

      setTimeout(() => {
        cellDiv.classList.remove("drop");
      }, 400);

      const winningLine = checkWinner();
      if (winningLine) {
        message.classList.add("winner")
        message.textContent = `Player ${playerTurn} wins!`;

        for (const [r, c] of winningLine) {
          document.getElementById(`${r}-${c}`).classList.add("win");
        }

        board.removeEventListener("click", handleClick);
      }else if (checkDraw()) {
        message.classList.add('winner')
        message.textContent = " It's a Draw!"
        board.removeEventListener('click', handleClick)

      } else {
        switchPlayer();
        message.textContent = `Player ${playerTurn}'s turn`;
      }
      break;
    }
  }
};

board.addEventListener("click", handleClick);

let checkDraw = () => {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 0) {
                return false
            } 
        }
    }
    return !checkWinner()
    
}

let checkWinner = () => {
  const directions = [
    { x: 0, y: 1 },
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 1, y: -1 },
  ];

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] !== playerTurn) continue;
      for (let { x, y } of directions) {
        const line = [[i, j]];
        for (let k = 1; k < 4; k++) {
          const ni = i + k * x;
          const nj = j + k * y;
          if (
            ni < 0 ||
            ni >= rows ||
            nj < 0 ||
            nj >= cols ||
            grid[ni][nj] !== playerTurn
          )
            break;
          line.push([ni, nj]);
        }
        if (line.length === 4) return line;
      }
    }
  }
  return null;
};


let switchPlayer = () => {
  playerTurn = playerTurn === 1 ? 2 : 1;
};










    // let checkWinner = () => {
    
    //   for (let i = 0; i < rows; i++) {
    //     for (let j = 0; j <= cols - 4; j++) {
    //         if (
    //             grid[i][j] === playerTurn &&
    //             grid[i][j + 1] === playerTurn &&
    //             grid[i][j + 2] === playerTurn &&
    //             grid[i][j + 3] ===  playerTurn
    //         )
    //             return true;
    //     }
    //   }
    
    //     for (let i = 0; i <= rows - 4; i++) {
    //     for (let j = 0; j < cols; j++) {
    //         if (
    //             grid[i][j] === playerTurn &&
    //             grid[i + 1][j] === playerTurn &&
    //             grid[i + 2][j] === playerTurn &&
    //             grid[i + 3][j] === playerTurn
    //         )
    //             return true
    
    //     }
    // }
    
    //   for (let i = 0; i <= rows - 4; i++) {
    //     for (let j = 0; j <= cols - 4; j++) {
    //       if (
    //         grid[i][j] === playerTurn &&
    //         grid[i + 1][j + 1] === playerTurn &&
    //         grid[i + 2][j + 2] === playerTurn &&
    //         grid[i + 3][j + 3] === playerTurn
    //       )
    //         return true;
    
    //     }
    //   }
    
    //   for (let i = 0; i <= rows - 4; i++) {
    //     for (let j = 3; j < cols; j++) {
    //       if (
    //         grid[i][j] === playerTurn &&
    //         grid[i + 1][j - 1] === playerTurn &&
    //         grid[i + 2][j - 2] === playerTurn &&
    //         grid[i + 3][j - 3] === playerTurn
    //       )
    //         return true;
    
    //     }
    //   }
    //   return false
    // };
