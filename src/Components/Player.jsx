import { useState } from "react";

export default function Player({ initialName, symbol, isActive, setPName }) {
  const [isEditting, setIsEditting] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);

  function handleInputChange(e) {
    setPlayerName(e.target.value);
  }
  function handleEditClick() {
    setIsEditting((prev) => !prev);
    setPName((prev) => ({ ...prev, [symbol]: playerName.toUpperCase() }));
  }
  let playerNameHTML = <span className="player-name">{playerName}</span>;
  if (isEditting) {
    playerNameHTML = (
      <input
        type="text"
        required
        value={playerName}
        onChange={handleInputChange}
      />
    );
  }
  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {playerNameHTML}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditting ? "Save" : "Edit"}</button>
    </li>
  );
}
