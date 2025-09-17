import React from "react";
import "./Button.css";

function Button({ text, color }) {
  return (
    <button style={{ backgroundColor: color }} className="custom-btn">
      {text}
    </button>
  );
}

export default Button;
