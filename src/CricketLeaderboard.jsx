import { useState } from "react";

function App() {
  const [firstName, setfirstName] = useState("");
  const [secondName, setsecondName] = useState("");
  const [country, setCountry] = useState("");
  const [runs, setRuns] = useState("");
  const [items, setItems] = useState([]);
  function handleAdd() {
    if (
      !firstName.trim() ||
      !secondName.trim() ||
      !country.trim() ||
      !runs.trim()
    ) {
      alert("Please fill in all fields before adding!");
      return;
    }

    setItems([
      ...items,
      {
        id: Date.now(),
        firstName: firstName.trim(),
        secondName: secondName.trim(),
        country: country.trim(),
        runs: runs.trim(),
      },
    ]);

    setfirstName("");
    setsecondName("");
    setCountry("");
    setRuns("");
  }
  console.log(items);

  function removeRecord(id) {
    setItems(items.filter((item) => item.id !== id));
  }
  function increaseScore(id) {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, runs: Number(item.runs) + 5 };
        }
        return item;
      }),
    );
  }
 function decreaseScore(id) {
  setItems(
    items.map((item) => {
      if (item.id === id && Number(item.runs) >= 5) {
        return { ...item, runs: Number(item.runs) - 5 };
      }
      return item;
    })
  );
}


  // return (
  //   <>
     
  //   </>
  // );
    return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className=" bg-rebeccapurple p-6 rounded-2xl shadow-lg">
      <h1 className="font-bold text-center !text-black mb-6">
  🏏 Cricket Leaderboard 🏏
</h1>
 
        <input className=" border-slate-300 rounded-lg px-3 py-3 bg-white text-black "
        id="firstName"
        type="text"
        value={firstName}
        placeholder="Enter First Name"
        onChange={(e) => setfirstName(e.target.value.replace(/[0-9]/g, ""))}
      ></input>
      <input
      className="m-2 border-slate-300 rounded-lg px-3 py-3 bg-white text-black "

        id="secondName"
        type="text"
        value={secondName}
        placeholder="Enter Second Name"
        onChange={(e) => setsecondName(e.target.value.replace(/[0-9]/g, ""))}
      ></input>
      <select
      className=" m-2 border-slate-300 rounded-lg px-3 py-3 bg-white text-slate-800 "
        id="country"
        value={country}
        placeholder="  Select Country "
        onChange={(e) => setCountry(e.target.value)}
      >
        <option value="">Select Country</option>
        <option value="India">India</option>
        <option value="Australia">Australia</option>
        <option value="England">England</option>
        <option value="South Africa">South Africa</option>
        <option value="New Zealand">New Zealand</option>
        <option value="Pakistan">Pakistan</option>
      </select>
      <input
      className="m-2 border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-800 "
        id="runs"
        type="number"
        value={runs}
        placeholder="Enter Runs"
        onChange={(e) => setRuns(e.target.value)}
      ></input>
      <button id="add-btn" onClick={handleAdd} className="bg-red-500 hover:bg-red-600 !text-white font-semibold px-5 py-2.5 rounded-full cursor-pointer ">
        Add
      </button>
      <ul id="item-list">
        {items
          .sort((a, b) => b.runs - a.runs)
          .map((item, i) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between bg-slate-50 border border-slate-200 p-4 rounded-xl">
            <h2 className="!text-black font-bold text-lg">
  {item.firstName} {item.secondName}
</h2>
              <p> {item.country}</p>
              <p> {item.runs}</p>
              <button id="remove" className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-3 py-1.5  " onClick={() => removeRecord(item.id)}>
              🗑️
              </button>
              <span>
                <button id="scoreadd"className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-3 py-1.5 cursor-pointer m-2" onClick={() => increaseScore(item.id)}>
                  +5
                </button>
                <button
                  id="scoresubtract" className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-3 py-1.5 m-2 "
                  onClick={() => decreaseScore(item.id)}
                >
                  -5 
                </button>
              </span>
            </li>
          ))}
      </ul>

      </div>
    </div>
  );
}

export default App;
