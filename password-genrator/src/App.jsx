import { useState } from "react";
import "./App.css";
import { FaCopy, FaKey } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [length, setLength] = useState(12);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  

  const generatePassword = () => {
    let chars = "";
    
    

    if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()_+[]{}<>?";

    if (!chars) {
      alert("Select at least one option!");
      return;
    }

    let pass = "";

    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(pass);
  };

  const copyPassword = () => {
  navigator.clipboard.writeText(password);
  toast.success("Password copied!");
};

  const getStrength = () => {
    let score = 0;
    if (uppercase) score++;
    if (lowercase) score++;
    if (numbers) score++;
    if (symbols) score++;
    if (length >= 12) score++;

    if (score <= 2) return "Weak 🔴";
    if (score <= 4) return "Medium 🟡";
    return "Strong 🟢";
  };

  return (
    <div className="container">
      <div className="card">
        <h1>
  <FaKey /> Password Generator
</h1>

        <div className="password-box">
          <input type="text" value={password} readOnly />
          <button onClick={copyPassword}>
  <FaCopy />
</button>
        </div>
        

        <button className="generate-btn" onClick={generatePassword}>
          Generate Password
        </button>
        

        <div className="slider-section">
          <p>Password Length: {length}</p>
          <input
            type="range"
            min="4"
            max="32"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
        </div>

        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={uppercase}
              onChange={() => setUppercase(!uppercase)}
            />
            Uppercase
          </label>

          <label>
            <input
              type="checkbox"
              checked={lowercase}
              onChange={() => setLowercase(!lowercase)}
            />
            Lowercase
          </label>

          <label>
            <input
              type="checkbox"
              checked={numbers}
              onChange={() => setNumbers(!numbers)}
            />
            Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={symbols}
              onChange={() => setSymbols(!symbols)}
            />
            Symbols
          </label>
        </div>

        <h3>Strength: {getStrength()}</h3>

        <button
          className="digital-btn"
          onClick={() =>
            window.open("https://digitalheroesco.com", "_blank")
          }
        >
          Built for Digital Heroes
        </button>

        <div className="footer">
          <p>Created by Amisha Bisht</p>
          <p>Email: bishtamisha19@gmail.com</p>
        </div>
      </div>
    </div>
  );
}

export default App;