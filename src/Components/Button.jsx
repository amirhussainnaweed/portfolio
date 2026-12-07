import React from "react";

const Button = ({ label, onClick, className, style, type = "button" }) => {
  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      style={style}
    >
      {label}
    </button>
  );
};

export default Button;
