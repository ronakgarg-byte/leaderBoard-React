
import { useState } from "react";

function CricketLeaderboard() {
  const [name, setName] = useState("");
  const [runs, setRuns] = useState("");
  const [country, setCountry] = useState("");
  const [players, setPlayers] = useState([]);

  function addPlayer() {
    if (name == "" || runs =="" || country == "") {
      alert("Please fill correct fields");
      return;
    }

    const newPlayer = {
      name: name,
      runs: runs,
      country: country
    };

    setPlayers([...players, newPlayer]);

    setName("");
    setRuns("");
    setCountry("");
  }

  return (
    <div>
      <h1>Cricket Leaderboard</h1>

      <input
        type="text"
        placeholder="Enter Player Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Runs"
        value={runs}
        onChange={(e) => setRuns(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />

      <button onClick={addPlayer}>Add Player</button>

      <h2>Player List</h2>

      {players.map((player, index) => (
        <div key={index}>
          <h3>{player.name}</h3>
          <p>Runs: {player.runs}</p>
          <p>Country: {player.country}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default CricketLeaderboard;
