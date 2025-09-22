import React from "react";

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = "", ...props }) => {
  return (
    <button
      {...props}
      className={`px-3 py-2 rounded-md bg-[#034C53]/10 text-[#034C53] hover:bg-[#034C53] hover:text-white border border-[#034C53] disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  )
}