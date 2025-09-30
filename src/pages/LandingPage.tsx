import logoIcon from "../assets/logoRecapp (2).png"; 
import AuthForm from "../auth/AuthForm";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRedirectPath } from "../auth/useRedirectPath";
import { login } from "../auth/authServices";
import { Button } from "../components/ui/shadcn/ui/button";

function LandingPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const from = useRedirectPath()

  const handleLogin = async () => {
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center min-h-screen">
      {/* Logo */}
      <div className="flex justify-center md:justify-start">
        <img 
          src={logoIcon} 
          alt="Recapp-logo" 
          className="h-82 md:h-162 w-auto" 
        />
      </div>

      {/* Texto solo en mobile */}
      <div className="block md:hidden mx-25 mb-6 text-center">
        <p className="text-lg font-semibold italic text-gray-500">
          Always learning, always growing.
        </p>
      </div>

      {/* Formulario solo en desktop */}
      <div className="hidden md:block w-full max-w-md">
        <AuthForm
          title="Sign In"
          error={error}
          onSubmit={handleLogin}
          setEmail={(e) => setEmail(e.target.value)}
          setPassword={(e) => setPassword(e.target.value)}
          isRegister={false}
          ctaText="You don't have an account?"
          ctaLink="/signup"
          ctaLinkText="Sign up here"
          buttonText="Sign In"
        />
      </div>

      {/* Botón login solo en mobile */}
      <div className="block md:hidden mt-3 w-full flex justify-center">
        <Button 
          size="lg" 
          onClick={() => navigate("/login")}
          className="px-8 text-lg"
        >
          Log In
        </Button>
      </div>
    </div>
  )
}

export default LandingPage
