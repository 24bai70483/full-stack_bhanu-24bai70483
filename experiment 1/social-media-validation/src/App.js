import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  const [chosenSocial, setChosenSocial] = useState("linkedin");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const limits = {
    linkedin: 3000,
    facebook: 5000,
    whatsapp: 10,
    x: 280
  };

  function validatePost() {

    if (content === "") {
      setMessage("Please write a post.");
    }
    else if (content.length > limits[chosenSocial]) {
      setMessage("Character limit exceeded!");
    }
    else {
      setMessage("Post is valid.");
    }
  }

  return (
    <div className="App">
      <header className="App-header">

        <img src={logo} className="App-logo" alt="logo" />

        <h2>Post Composer</h2>

        <select
          value={chosenSocial}
          onChange={(e) => setChosenSocial(e.target.value)}
        >
          <option value="linkedin">LinkedIn</option>
          <option value="facebook">Facebook</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="x">X</option>
        </select>

        <br /><br />

<textarea
  rows="6"
  cols="40"
  placeholder="Write your post..."
  value={content}
  onChange={(e) => {
    const text = e.target.value;

    if (text.length <= limits[chosenSocial]) {
      setContent(text);
      setMessage("");
    } else {
      setMessage(
        "Character limit exceeded! Maximum " +
        limits[chosenSocial] +
        " characters allowed."
      );
    }
  }}
/>
       <p
  style={{
    color: content.length >= limits[chosenSocial] ? "red" : "white",
    fontWeight: "bold",
  }}
>
  {content.length} / {limits[chosenSocial]} Characters
</p>
        <button onClick={validatePost}>
          Validate Post
        </button>

        <h3>{message}</h3>

      </header>
    </div>
  );
}

export default App;
