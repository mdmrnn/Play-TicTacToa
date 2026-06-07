import { useState } from "react";
import Player from "./Components/Player";
import GameBoard from "./Components/GameBoard";
import Log from "./Components/Log";
import GameOver from "./Components/GameOver";
import { winningCombs } from "./Components/winningCombs";

const PLAYER = {
  X: "MAX",
  O: "MAD",
};
const INITIAL_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function getActiveSymbol(gameTurns) {
  let activeSymbol = "X";
  if (gameTurns.length > 0 && gameTurns[0].symbol === "X") activeSymbol = "O";
  return activeSymbol;
}

function updateBoard(gameTurns) {
  let updatedBoard = [...INITIAL_BOARD.map((row) => [...row])];
  for (const turn of gameTurns) {
    updatedBoard[turn.square.row][turn.square.col] = turn.symbol;
  }
  // console.log([...INITIAL_BOARD]);
  // console.log(updatedBoard);
  return updatedBoard;
}

function getWinner(updatedBoard, gameTurns, pName) {
  let winner = "";
  for (const winComb of winningCombs) {
    const firstBtn =
      updatedBoard[Number(String(winComb[0]).slice(0, 1) - 1)][
        Number(String(winComb[0]).slice(1) - 1)
      ];
    const secondBtn =
      updatedBoard[Number(String(winComb[1]).slice(0, 1) - 1)][
        Number(String(winComb[1]).slice(1) - 1)
      ];
    const thirdBtn =
      updatedBoard[Number(String(winComb[2]).slice(0, 1) - 1)][
        Number(String(winComb[2]).slice(1) - 1)
      ];

    if (firstBtn && firstBtn === secondBtn && firstBtn === thirdBtn) {
      winner = pName[firstBtn];
    }
  }
  if (gameTurns.length === 9 && winner === "") {
    winner = "draw";
  }
  return winner;
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const [pName, setPName] = useState(PLAYER);

  console.log(pName);

  const activeSymbol = getActiveSymbol(gameTurns);

  function handleSelection(rowIndex, playerSymbolIndex) {
    setGameTurns((prev) => {
      const activeSymbol = getActiveSymbol(prev);
      const updatedTurns = [
        {
          square: { row: rowIndex, col: playerSymbolIndex },
          symbol: activeSymbol,
        },
        ...prev,
      ];
      return updatedTurns;
    });
  }

  function handleReset() {
    setGameTurns([]);
  }

  let updatedBoard = updateBoard(gameTurns);
  let winner = getWinner(updatedBoard, gameTurns, pName);

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            setPName={setPName}
            initialName={PLAYER.X}
            symbol="X"
            isActive={activeSymbol === "X"}
          />
          <Player
            setPName={setPName}
            initialName={PLAYER.O}
            symbol="O"
            isActive={activeSymbol === "O"}
          />
        </ol>
        {winner && (
          <GameOver winner={winner} handleReset={() => handleReset()} />
        )}
        <GameBoard
          handleSelection={handleSelection}
          updatedBoard={updatedBoard}
        />
      </div>
      <Log gameTurns={gameTurns} />
    </main>
  );
}

export default App;
