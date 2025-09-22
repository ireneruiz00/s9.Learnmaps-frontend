import React from "react";

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = "", ...props }) => {
  return (
    <button
      {...props}
      className={`px-3 py-2 rounded-md bg-white text-[#EF8772] hover:bg-blue-700 disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  )
}