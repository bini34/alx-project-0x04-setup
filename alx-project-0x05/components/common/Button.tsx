import React from "react";

interface ButtonProps {
  buttonLabel: string;
  buttonBackgroundColor: string;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ buttonLabel, buttonBackgroundColor, onClick }) => (
  <button
    style={{ backgroundColor: buttonBackgroundColor }}
    className="text-white font-semibold py-2 px-6 rounded-full text-lg transition duration-300 shadow-lg"
    onClick={onClick}
  >
    {buttonLabel}
  </button>
);

export default Button;
