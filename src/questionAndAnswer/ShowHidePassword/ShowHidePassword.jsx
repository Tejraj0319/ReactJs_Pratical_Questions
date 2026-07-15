import React, { useState } from "react";
import "./ShowHidePassword.css"

function ShowHidePassword() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };
  return (
    <div className="container">
      <h2>Show/Hide Password</h2>

      <input
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter Password"
      />
      <button onClick={togglePassword}>{showPassword ? "Hide" : "Show"}</button>
    </div>
  );
}

export default ShowHidePassword;
