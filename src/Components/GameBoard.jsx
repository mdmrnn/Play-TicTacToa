export default function GameBoard({ handleSelection, updatedBoard }) {
  return (
    <ol id="game-board">
      {updatedBoard.map((row, rowIndex) => {
        return (
          <li key={rowIndex}>
            <ol>
              {row.map((symbol, symbolIndex) => (
                <li key={symbolIndex}>
                  <button
                    onClick={() => handleSelection(rowIndex, symbolIndex)}
                    disabled={symbol}
                  >
                    {symbol}
                  </button>
                </li>
              ))}
            </ol>
          </li>
        );
      })}
    </ol>
  );
}
