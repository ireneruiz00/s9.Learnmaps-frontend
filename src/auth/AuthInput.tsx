import type { InputProps } from "./authProps"; 

export default function AuthInput({ placeholder, onChange, type = "text" }: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="p-2 rounded border"
      onChange={onChange}
    />
  );
}