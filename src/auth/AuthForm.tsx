import { Link } from "react-router-dom"
import type { FormProps } from "./authProps"; 
import AuthInput from "./AuthInput";


function AuthForm({ title, onSubmit, error,  ctaText,  ctaLink,  ctaLinkText,  setEmail,  setPassword,  buttonText, setFirstName, setLastName, isRegister = false}: FormProps) {
  return (
    <div className="flex flex-col gap-6 bg-white shadow-lg border border-gray-200 p-8 rounded-2xl max-w-md mx-auto mt-4">
      {/* Título */}
      <h2 className="text-3xl font-bold text-[#00303F] text-center">{title}</h2>

      {/* Error */}
      {error && (
        <p className="text-sm text-red-600 bg-red-100 border border-red-300 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}

      {/* Campos */}
      <div className="flex flex-col gap-4">
        {isRegister && (
          <>
            <AuthInput placeholder="First name" type="text" onChange={setFirstName ?? (() => {})} />
            <AuthInput placeholder="Last name" type="text" onChange={setLastName ?? (() => {})} />
          </>
        )}
        <AuthInput placeholder="Email" type="email" onChange={setEmail} />
        <AuthInput placeholder="Password" type="password" onChange={setPassword} />
      </div>

      {/* Botón */}
      <button
        onClick={onSubmit}
        className="w-full bg-[#00303F] text-white py-3 rounded-xl font-semibold transition-all hover:bg-[#034C53] focus:ring-2 focus:ring-[#FFD166]"
      >
        {buttonText}
      </button>

      {/* CTA */}
      <span className="flex justify-center gap-1 text-sm">
        {ctaText}
        <Link to={ctaLink} className="font-medium text-[#00303F] hover:underline">
          {ctaLinkText}
        </Link>
      </span>
    </div>
  );
}

export default AuthForm