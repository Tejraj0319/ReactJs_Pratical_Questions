import React, { useState } from "react";
import "./CharacterCounter.css";
const CharacterCounter = () => {
  const [text, setText] = useState("");
  const handleChange = (e) => {
    const value = e.target.value;
    if (value.length < 100) {
      setText(value);
    }
  };
  return (
    <div className="container">
      <h2>Character Counter</h2>
      <textarea
        value={text}
        onChange={handleChange}
        rows={5}
        cols={30}
        placeholder="Start Typing..."
      />
      <div className="info">
        <p>{text.length}/100</p>
        {text.length > 80 && (
          <span className="warning">Approaching limit!</span>
        )}
      </div>
    </div>
  );
};
export default CharacterCounter;
