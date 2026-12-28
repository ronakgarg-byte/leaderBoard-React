import { useState } from "react";

function App() {
  const [firstName, setfirstName] = useState('');
  const [secondName, setsecondName] = useState('');
  const [country, setCountry] = useState('');
  const [runs, setRuns] = useState('');
  const [items, setItems] = useState([]);
function handleAdd() {
 
  if (!firstName.trim() || !secondName.trim() || !country.trim() || !runs.trim()) {
    alert("Please fill in all fields before adding!");
    return; 
  }

 
  setItems([
    ...items,{firstName: firstName.trim(),secondName: secondName.trim(), country: country.trim(),
      runs: runs.trim(),
    },
  ]);


  setfirstName('');
  setsecondName('');
  setCountry('');
  setRuns('');
}


  return (
    <>
      <input id="firstName" type="text" value={firstName} placeholder="Enter First Name"  onChange={(e) => setfirstName(e.target.value.replace(/[0-9]/g, ''))}></input>
      <input id="secondName" type ="text"value={secondName}placeholder="Enter Second Name"onChange={(e) => setsecondName(e.target.value.replace(/[0-9]/g, ''))}></input>
           <select id="country" value={country}placeholder="  Select Country " onChange={(e) => setCountry(e.target.value)}>
        <option value="">Select Country</option>
        <option value="India">India</option>
        <option value="Australia">Australia</option>
        <option value="England">England</option>
        <option value="South Africa">South Africa</option>
        <option value="New Zealand">New Zealand</option>
        <option value="Pakistan">Pakistan</option>
   </select>
      <input id="runs" type="number" value={runs}placeholder="Enter Runs" onChange={(e) => setRuns(e.target.value)}></input>
      <button id="add-btn" onClick={handleAdd}>Add</button>
      <ul id="item-list">
        {items.map((item, i) => (
          <li key={i}>
           <h2>Name: {item.firstName}  {item.secondName}</h2>
          <p> country: {item.country}</p>
           <p>Runs: {item.runs}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
