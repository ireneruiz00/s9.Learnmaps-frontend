import React from "react";

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & { 
  label?: string 
}

export const Select = React.forwardRef<HTMLSelectElement, Props>(
  ({ label, children, className = "", ...props }, ref) => {
    return (
      <label className="block">
        {label && <span className="block text-sm mb-1">{label}</span>}
        <select
          ref={ref}
          {...props}
          className={`w-full border rounded px-2 py-1 ${className}`}
        >
          {children}
        </select>
      </label>
    )
  }
)

Select.displayName = "Select";