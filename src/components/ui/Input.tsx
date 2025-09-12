import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };

export const Input: React.FC<Props> = ({ label, ...props }) => {
  return (
    <label className="block">
      {label && <span className="block text-sm mb-1">{label}</span>}
      <input {...props} className="w-full border rounded px-2 py-1" />
    </label>
  )
}