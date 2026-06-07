export default function Log({ gameTurns }) {
  // const { square, symbol } = gameTurn;
  // const { row, col } = square;

  return (
    <ol id="log">
      {gameTurns.map((turn) => (
        <li key={`${turn.square.row}${turn.square.col}`}>
          {turn.symbol} Selected: {turn.square.row},{turn.square.col}
        </li>
      ))}
    </ol>
  );
}
