import React from "react";

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string };

export const Select: React.FC<Props> = ({ label, children, ...props }) => {
  return (
    <label className="block">
      {label && <span className="block text-sm mb-1">{label}</span>}
      <select {...props} className="w-full border rounded px-2 py-1">
        {children}
      </select>
    </label>
  )
}