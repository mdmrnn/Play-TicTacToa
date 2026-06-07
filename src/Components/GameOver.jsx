export default function GameOver({ winner, handleReset }) {
  return (
    <div id="game-over">
      <h2>Game Over!</h2>

      {winner && winner !== "draw" && <p>{winner} won!</p>}
      {winner === "draw" && <p>It&apos;s a draw!</p>}

      <p>
        <button onClick={() => handleReset()}>Rematch!</button>
      </p>
    </div>
  );
}
