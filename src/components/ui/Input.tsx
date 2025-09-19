import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { 
  label?: string 
}

export const Input = React.forwardRef<HTMLInputElement, Props>(
  ({ label, className = "", ...props }, ref) => {
    return (
      <label className="block">
        {label && <span className="block text-sm mb-1">{label}</span>}
        <input
          ref={ref}
          {...props}
          className={`w-full border rounded px-2 py-1 ${className}`}
        />
      </label>
    )
  }
)

Input.displayName = "Input";