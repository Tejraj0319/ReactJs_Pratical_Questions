import React, { useState, useEffect } from "react";
import "./DebounceRate.css";

const DebounceRate = () => {
  const [text, setText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(text);
    }, 1000);
    return () => clearTimeout(timer);
  }, [text]);

  useEffect(() => {
    console.log("API CALL: ", debouncedText);
  }, [debouncedText]);

  return (
    <div className="container">
      <div className="card">
        <h1>Debounce Search</h1>

        <input
          type="text"
          placeholder="Type something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="box">
          <h4>Debounced Value</h4>
          <p className="debounced">
            {debouncedText || "Waiting for typing..."}
          </p>
        </div>
      </div>
    </div>
  );
};
export default DebounceRate;
